let idEditarRespuesta = null;

const obtenerRespuestas = async () => {
  try {
    const [respRespuestas, respTickets, respAgentes] = await Promise.all([
      axios.get("http://localhost:3000/respuestas?_sort=id&_order=desc"),
      axios.get("http://localhost:3000/tickets"),
      axios.get("http://localhost:3000/agentes"),
    ]);
    const respuestas = respRespuestas.data;
    const tickets = respTickets.data;
    const agentes = respAgentes.data;
    const tbody = document.getElementById("tablaRespuestas");
    tbody.innerHTML = "";

    respuestas.forEach((respuesta) => {
      const ticket = tickets.find((t) => t.id === respuesta.ticketId);
      const agente = agentes.find((a) => a.id === respuesta.agenteId);
      const tituloTicket = ticket ? ticket.titulo : "—";
      const nombreAgente = agente ? agente.nombre : "—";
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <th scope="row">${respuesta.id}</th>
        <td>${tituloTicket}</td>
        <td>${nombreAgente}</td>
        <td>${respuesta.texto}</td>
        <td>${respuesta.fecha}</td>
        <td><button onclick="editarInputRespuesta(${respuesta.id}, '${respuesta.texto}')" class="btn btn-warning"><i class="fa-solid fa-edit"></i></button></td>
        <td><button onclick="eliminarRespuesta(${respuesta.id})" class="btn btn-danger"><i class="fa-solid fa-trash"></i></button></td>
      `;
      tbody.appendChild(tr);
    });
  } catch (error) {
    console.error("Error al obtener las respuestas:", error);
  }
};

const agregarRespuesta = async () => {
  try {
    const ticketId = Number(
      document.getElementById("inputRespuestaTicketId").value,
    );
    const agenteId = Number(
      document.getElementById("inputRespuestaAgenteId").value,
    );
    const texto = document.getElementById("inputRespuestaTexto").value;
    const fecha = new Date().toLocaleDateString();

    const datos = { ticketId, agenteId, texto, fecha };

    const response = await axios.post(
      "http://localhost:3000/respuestas",
      datos,
    );
    limpiarInputsRespuesta();
    obtenerRespuestas();
  } catch (error) {
    console.error("Error al crear la respuesta:", error);
  }
};

const editarInputRespuesta = (id, texto) => {
  idEditarRespuesta = id;
  document.getElementById("inputRespuestaTexto").value = texto;
  const btn = document.getElementById("btnAgregarRespuesta");
  btn.textContent = "Actualizar respuesta";
  btn.onclick = editarRespuesta;
};

const editarRespuesta = async () => {
  try {
    const texto = document.getElementById("inputRespuestaTexto").value;
    const nuevoEstado = document.getElementById("inputRespuestaEstado").value;
    const fecha = new Date().toLocaleDateString();
    const btn = document.getElementById("btnAgregarRespuesta");
    btn.textContent = "Agregar respuesta";
    btn.onclick = agregarRespuesta;

    const datos = { ticketId, agenteId, texto, fecha };
    await axios.post("http://localhost:3000/respuestas", datos);

    // Actualiza el estado del ticket asociado
    await axios.patch(`http://localhost:3000/tickets/${ticketId}`, {
      estado: nuevoEstado,
    });
    // const response = await axios.patch(
    //   `http://localhost:3000/respuestas/${idEditarRespuesta}`,
    //   datos,
    // );
    idEditarRespuesta = null;
    limpiarInputsRespuesta();
    obtenerRespuestas();
  } catch (error) {
    console.error("Error al editar la respuesta:", error);
  }
};

const eliminarRespuesta = async (id) => {
  try {
    const response = await axios.delete(
      `http://localhost:3000/respuestas/${id}`,
    );
    obtenerRespuestas();
  } catch (error) {
    console.error("Error al eliminar la respuesta:", error);
  }
};

const limpiarInputsRespuesta = () => {
  document.getElementById("inputRespuestaTexto").value = "";
};

obtenerRespuestas();
