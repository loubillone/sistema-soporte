let idEditar = null;
let ticketsData = [];
const claseBadgePrioridad = (prioridad) =>
  `badge-prioridad badge-${prioridad.toLowerCase()}`;

const claseBadgeEstado = (estado) =>
  `badge-estado badge-${estado.toLowerCase().replace(/\s+/g, "-")}`;

const obtenerDatos = async () => {
  try {
    const [respTickets, respAgentes, respRespuestas] = await Promise.all([
      axios.get("http://localhost:3000/tickets"),
      axios.get("http://localhost:3000/agentes"),
      axios.get("http://localhost:3000/respuestas"),
    ]);
    const datos = respTickets.data;
    const agentes = respAgentes.data;
    ticketsData = datos;
    const tbody = document.getElementById("tablaTickets");
    tbody.innerHTML = "";

    datos.forEach((ticket) => {
      const agente = agentes.find((a) => a.id === ticket.agenteId);
      const nombreAgente = agente ? agente.nombre : "Sin asignar";
      const cerrado = ticket.estado === "Cerrado";
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <th scope="row">${ticket.id}</th>
         <td>${ticket.titulo}</td>
        <td>${ticket.descripcion}</td>
        <td><span class="${claseBadgePrioridad(ticket.prioridad)}">${ticket.prioridad}</span></td>
        <td><span class="${claseBadgeEstado(ticket.estado)}">${ticket.estado}</span></td>
        <td>${nombreAgente}</td>
        <td><button onclick="editarInputTicket(${ticket.id}, '${ticket.titulo}', '${ticket.descripcion}', '${ticket.prioridad}', '${ticket.estado}', ${ticket.agenteId})" class="btn btn-warning" id="btnEditar" ${cerrado ? "disabled title='Ticket cerrado, no editable'" : ""}><i class="fa-solid fa-edit"></i></button></td>
        <td><button onclick="eliminarTicket(${ticket.id})" class="btn btn-danger" id="btnEliminar"><i class="fa-solid fa-trash"></i></button></td>
        
      `;
      tbody.appendChild(tr);
    });

    llenarSelectTickets(datos, respRespuestas.data);
  } catch (error) {
    console.error("Error al obtener los datos:", error);
  }
};

const llenarSelectTickets = (tickets, respuestas = []) => {
  const select = document.getElementById("inputRespuestaTicketId");
  if (!select) return;
  const valorActual = select.value;
  const idsConRespuesta = respuestas.map((r) => r.ticketId);
  const ticketsSinRespuesta = tickets.filter(
    (t) => !idsConRespuesta.includes(t.id),
  );
  select.innerHTML = "";
  ticketsSinRespuesta.forEach((ticket) => {
    const option = document.createElement("option");
    option.value = ticket.id;
    option.textContent = `#${ticket.id} - ${ticket.titulo}`;
    select.appendChild(option);
  });
  if (valorActual) select.value = valorActual;
  if (typeof actualizarAgenteDeRespuesta === "function") {
    actualizarAgenteDeRespuesta();
  }
};

const agregarTicket = async () => {
  try {
    const titulo = document.getElementById("inputTitulo").value;
    const descripcion = document.getElementById("inputDescripcion").value;
    const prioridad = document.getElementById("inputPrioridad").value;
    const agenteId = Number(document.getElementById("inputAgenteTicket").value);

    const datos = {
      titulo,
      descripcion,
      prioridad,
      estado: "Abierto",
      agenteId,
    };

    const response = await axios.post("http://localhost:3000/tickets", datos);
    obtenerDatos();
    obtenerAgentes();
    obtenerRespuestas();
  } catch (error) {
    console.log(error);
  }
};

const eliminarTicket = async (id) => {
  try {
    const ticketId = Number(id);
    const respRespuestas = await axios.get("http://localhost:3000/respuestas");
    const respuestasDelTicket = respRespuestas.data.filter(
      (r) => r.ticketId === ticketId,
    );
    await Promise.all(
      respuestasDelTicket.map((r) =>
        axios.delete(`http://localhost:3000/respuestas/${r.id}`),
      ),
    );

    await axios.delete(`http://localhost:3000/tickets/${ticketId}`);
    obtenerDatos();
    obtenerAgentes();
    obtenerRespuestas();
  } catch (error) {
    console.log(error);
  }
};

const editarInputTicket = async (
  id,
  titulo,
  descripcion,
  prioridad,
  estado,
  agenteId,
) => {
  idEditar = id;
  document.getElementById("inputTitulo").value = titulo;
  document.getElementById("inputDescripcion").value = descripcion;
  document.getElementById("inputPrioridad").value = prioridad;
  document.getElementById("inputAgenteTicket").value = agenteId;
  const btn = document.getElementById("btnAgregarTicket");
  btn.textContent = "Actualizar ticket";
  btn.onclick = editarTicket;
};

const editarTicket = async () => {
  try {
    const titulo = document.getElementById("inputTitulo").value;
    const descripcion = document.getElementById("inputDescripcion").value;
    const prioridad = document.getElementById("inputPrioridad").value;
    const agenteId = Number(document.getElementById("inputAgenteTicket").value);
    const btn = document.getElementById("btnAgregarTicket");
    btn.textContent = "Agregar ticket";
    btn.onclick = agregarTicket;

    const datos = {
      titulo,
      descripcion,
      prioridad,
      agenteId,
    };

    const response = await axios.patch(
      `http://localhost:3000/tickets/${idEditar}`,
      datos,
    );
    obtenerDatos();
    obtenerAgentes();
    obtenerRespuestas();
  } catch (error) {
    console.log(error);
  }
};
obtenerDatos();
