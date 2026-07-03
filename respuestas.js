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
      const cerrado = ticket && ticket.estado === "Cerrado";
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <th scope="row">${respuesta.id}</th>
        <td>${tituloTicket}</td>
        <td>${nombreAgente}</td>
        <td>${respuesta.texto}</td>
        <td>${respuesta.fecha}</td>
        <td><button onclick="editarInputRespuesta(${respuesta.id}, ${respuesta.ticketId}, ${respuesta.agenteId}, '${respuesta.texto}')" class="btn btn-warning" ${cerrado ? "disabled title='Ticket cerrado, no editable'" : ""}><i class="fa-solid fa-edit"></i></button></td>
        <td><button onclick="eliminarRespuesta(${respuesta.id})" class="btn btn-danger"><i class="fa-solid fa-trash"></i></button></td>
      `;
      tbody.appendChild(tr);
    });
  } catch (error) {
    console.error("Error al obtener las respuestas:", error);
  }
};

// En modo alta, el agente lo define el ticket seleccionado (no se puede elegir otro)
const actualizarAgenteDeRespuesta = () => {
  if (idEditarRespuesta !== null) return;
  const selectTicket = document.getElementById("inputRespuestaTicketId");
  const selectAgente = document.getElementById("inputRespuestaAgenteId");
  if (!selectTicket || !selectAgente) return;

  const ticketId = Number(selectTicket.value);
  const ticket = ticketsData.find((t) => t.id === ticketId);
  if (ticket) selectAgente.value = ticket.agenteId;
  selectAgente.disabled = true;
};

const agregarRespuesta = async () => {
  try {
    const selectTicket = document.getElementById("inputRespuestaTicketId");
    if (!selectTicket.value) {
      console.warn("No hay tickets disponibles para responder.");
      return;
    }
    const ticketId = Number(selectTicket.value);
    const agenteId = Number(
      document.getElementById("inputRespuestaAgenteId").value,
    );
    const texto = document.getElementById("inputRespuestaTexto").value;
    const estado = document.getElementById("inputRespuestaEstado").value;
    const fecha = new Date().toLocaleDateString();

    const datos = { ticketId, agenteId, texto, fecha };

    await axios.post("http://localhost:3000/respuestas", datos);
    await axios.patch(`http://localhost:3000/tickets/${ticketId}`, { estado });

    limpiarInputsRespuesta();
    obtenerRespuestas();
    obtenerDatos();
  } catch (error) {
    console.error("Error al crear la respuesta:", error);
  }
};

const editarInputRespuesta = (id, ticketId, agenteId, texto) => {
  idEditarRespuesta = id;

  const selectTicket = document.getElementById("inputRespuestaTicketId");
  const selectAgente = document.getElementById("inputRespuestaAgenteId");
  const selectEstado = document.getElementById("inputRespuestaEstado");

  // El ticket ya tiene respuesta, así que puede no estar en el select: lo agregamos
  const existeOpcion = [...selectTicket.options].some(
    (o) => Number(o.value) === ticketId,
  );
  if (!existeOpcion) {
    const ticket = ticketsData.find((t) => t.id === ticketId);
    const option = document.createElement("option");
    option.value = ticketId;
    option.textContent = ticket
      ? `#${ticket.id} - ${ticket.titulo}`
      : `#${ticketId}`;
    selectTicket.appendChild(option);
  }
  selectTicket.value = ticketId;
  selectTicket.disabled = true; // el ticket no se cambia al editar

  // En edición sí se puede elegir otro agente
  selectAgente.disabled = false;
  selectAgente.value = agenteId;

  const ticket = ticketsData.find((t) => t.id === ticketId);
  if (ticket) selectEstado.value = ticket.estado;

  document.getElementById("inputRespuestaTexto").value = texto;

  const btn = document.getElementById("btnAgregarRespuesta");
  btn.textContent = "Actualizar respuesta";
  btn.onclick = editarRespuesta;
};

const editarRespuesta = async () => {
  try {
    const ticketId = Number(
      document.getElementById("inputRespuestaTicketId").value,
    );
    const agenteId = Number(
      document.getElementById("inputRespuestaAgenteId").value,
    );
    const texto = document.getElementById("inputRespuestaTexto").value;
    const estado = document.getElementById("inputRespuestaEstado").value;

    await axios.patch(`http://localhost:3000/respuestas/${idEditarRespuesta}`, {
      texto,
      agenteId,
    });
    await axios.patch(`http://localhost:3000/tickets/${ticketId}`, {
      estado,
      agenteId,
    });

    idEditarRespuesta = null;
    limpiarInputsRespuesta();
    obtenerRespuestas();
    obtenerDatos();
    obtenerAgentes();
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

  const selectTicket = document.getElementById("inputRespuestaTicketId");
  const btn = document.getElementById("btnAgregarRespuesta");
  selectTicket.disabled = false;
  btn.textContent = "Agregar respuesta";
  btn.onclick = agregarRespuesta;
};

document
  .getElementById("inputRespuestaTicketId")
  .addEventListener("change", actualizarAgenteDeRespuesta);

obtenerRespuestas();
