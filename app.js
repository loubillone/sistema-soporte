const obtenerAgentes = async () => {
  try {
    const [respAgentes, respTickets] = await Promise.all([
      axios.get("http://localhost:3000/agentes"),
      axios.get("http://localhost:3000/tickets"),
    ]);
    const agentes = respAgentes.data;
    const tickets = respTickets.data;
    const tbody = document.getElementById("tablaAgentes");
    tbody.innerHTML = "";

    agentes.forEach((agente) => {
      const cantidadTickets = tickets.filter(
        (t) => t.agenteId === agente.id,
      ).length;
      const tr = document.createElement("tr");
      tr.innerHTML = `
    <td>${agente.id}</td>
    <td>${agente.nombre}</td>
    <td>${agente.especialidad}</td>
    <td>${cantidadTickets}</td>
    <td><button onclick="inputsEditar('${agente.id}', '${agente.nombre}', '${agente.especialidad}')" class="btn btn-warning"><i class="fa-solid fa-edit"></i></button></td>
    <td><button onclick="eliminarAgente('${agente.id}')" class="btn btn-danger"><i class="fa-solid fa-trash"></i></button></td>
  `;
      tbody.appendChild(tr);
    });

    llenarSelectAgentes(agentes);
  } catch (error) {
    console.error("Error al obtener agentes:", error);
  }
};

const llenarSelectAgentes = (agentes) => {
  const selects = [
    document.getElementById("inputAgenteTicket"),
    document.getElementById("inputRespuestaAgenteId"),
  ];
  selects.forEach((select) => {
    if (!select) return;
    const valorActual = select.value;
    select.innerHTML = "";
    agentes.forEach((agente) => {
      const option = document.createElement("option");
      option.value = agente.id;
      option.textContent = agente.nombre;
      select.appendChild(option);
    });
    if (valorActual) select.value = valorActual;
  });
  if (typeof actualizarAgenteDeRespuesta === "function") {
    actualizarAgenteDeRespuesta();
  }
};

const crearAgente = async () => {
  try {
    const nombre = document.getElementById(`inputNombre`).value;
    const especialidad = document.getElementById(`inputEspecialidad`).value;
    const nuevoAgente = { nombre, especialidad };

    const response = await axios.post(
      "http://localhost:3000/agentes",
      nuevoAgente,
    );
    obtenerAgentes();
  } catch (error) {
    console.error("Error al crear agente:", error);
  }
};

const eliminarAgente = async (id) => {
  try {
    const agenteId = Number(id);

    const [respTickets, respRespuestas] = await Promise.all([
      axios.get("http://localhost:3000/tickets"),
      axios.get("http://localhost:3000/respuestas"),
    ]);

    const ticketsDelAgente = respTickets.data.filter(
      (t) => t.agenteId === agenteId,
    );
    const idsTicketsDelAgente = ticketsDelAgente.map((t) => t.id);

    const respuestasABorrar = respRespuestas.data.filter(
      (r) =>
        r.agenteId === agenteId || idsTicketsDelAgente.includes(r.ticketId),
    );

    await Promise.all(
      respuestasABorrar.map((r) =>
        axios.delete(`http://localhost:3000/respuestas/${r.id}`),
      ),
    );
    await Promise.all(
      ticketsDelAgente.map((t) =>
        axios.delete(`http://localhost:3000/tickets/${t.id}`),
      ),
    );
    await axios.delete(`http://localhost:3000/agentes/${agenteId}`);

    obtenerAgentes();
    obtenerDatos();
    obtenerRespuestas();
  } catch (error) {
    console.log(error);
  }
};

let IdEditar = null;
const inputsEditar = (id, nombre, especialidad) => {
  document.getElementById("inputNombre").value = nombre;
  document.getElementById("inputEspecialidad").value = especialidad;
  IdEditar = id;
  const btn = document.getElementById("btnAgregar");
  btn.textContent = "Actualizar Agente";
  btn.onclick = editarAgente;
};

const editarAgente = async () => {
  try {
    const nombre = document.getElementById("inputNombre").value;
    const especialidad = document.getElementById("inputEspecialidad").value;
    const btn = document.getElementById("btnAgregar");
    btn.textContent = "Agregar Agente";
    btn.onclick = crearAgente;
    const datos = { nombre, especialidad };

    const response = await axios.patch(
      `http://localhost:3000/agentes/${IdEditar}`,
      datos,
    );
    obtenerAgentes();
    obtenerDatos();
    obtenerRespuestas();
  } catch (error) {
    console.log(error);
  }
};
document.getElementById("btnAgregar").onclick = crearAgente;
obtenerAgentes();
