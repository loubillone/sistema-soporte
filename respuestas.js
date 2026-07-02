let idEditarRespuesta = null;

const obtenerRespuestas = async () => {
  try {
    const response = await axios.get(
      "http://localhost:3000/respuestas?_sort=id&_order=desc",
    );
    const respuestas = response.data;
    const tbody = document.getElementById("tablaRespuestas");
    tbody.innerHTML = "";

    respuestas.forEach((respuesta) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <th scope="row">${respuesta.id}</th>
        <td>${respuesta.ticketId}</td>
        <td>${respuesta.agenteId}</td>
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
    const btn = document.getElementById("btnAgregarRespuesta");
    btn.textContent = "Agregar respuesta";
    btn.onclick = agregarRespuesta;

    const datos = { texto };

    const response = await axios.patch(
      `http://localhost:3000/respuestas/${idEditarRespuesta}`,
      datos,
    );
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
  document.getElementById("inputRespuestaTicketId").value = "";
  document.getElementById("inputRespuestaAgenteId").value = "";
  document.getElementById("inputRespuestaTexto").value = "";
};

obtenerRespuestas();
