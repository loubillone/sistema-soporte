let idEditar = null;

const obtenerDatos = async () => {
  try {
    const response = await axios.get("http://localhost:3000/tickets");
    const datos = response.data;
    const tbody = document.getElementById("tablaTickets");
    console.log(datos);

    datos.forEach((ticket) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <th scope="row">${ticket.id}</th>
         <td>${ticket.titulo}</td>
        <td>${ticket.descripcion}</td>
        <td>${ticket.prioridad}</td>
        <td>${ticket.estado}</td>
        <td>${ticket.agente}</td>
        <td><button onclick="editarInputTicket(${ticket.id}, '${ticket.titulo}', '${ticket.descripcion}', '${ticket.prioridad}', '${ticket.estado}','${ticket.agente}')" class="btn btn-warning" id="btnEditar"><i class="fa-solid fa-edit"></i></button></td>
        <td><button onclick="eliminarTicket(${ticket.id})" class="btn btn-danger" id="btnEliminar"><i class="fa-solid fa-trash"></i></button></td>
        
      `;
      tbody.appendChild(tr);
    });
  } catch (error) {
    console.error("Error al obtener los datos:", error);
  }
};

const agregarTicket = async () => {
  try {
    const titulo = document.getElementById("inputTitulo").value;
    const descripcion = document.getElementById("inputDescripcion").value;
    const prioridad = document.getElementById("inputPrioridad").value;
    const estado = document.getElementById("inputEstado").value;
    // const agente = document.getElementById("inputAgente").value;

    const datos = {
      titulo,
      descripcion,
      prioridad,
      estado,
      //   agente,
    };

    const response = await axios.post("http://localhost:3000/tickets", datos);
    obtenerDatos();
  } catch (error) {
    console.log(error);
  }
};

const eliminarTicket = async (id) => {
  try {
    const response = await axios.delete(`http://localhost:3000/tickets/${id}`);
    obtenerDatos;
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
  //   agente,
) => {
  idEditar = id;
  document.getElementById("inputTitulo").value = titulo;
  document.getElementById("inputDescripcion").value = descripcion;
  document.getElementById("inputPrioridad").value = prioridad;
  document.getElementById("inputEstado").value = estado;
  //   document.getElementById("inputAgente").value = agente;
  const btn = document.getElementById("btnAgregar");
  btn.textContent = "Actualizar ticket";
  btn.onclick = editarTicket;
};

const editarTicket = async () => {
  try {
    const titulo = document.getElementById("inputTitulo").value;
    const descripcion = document.getElementById("inputDescripcion").value;
    const prioridad = document.getElementById("inputPrioridad").value;
    const estado = document.getElementById("inputEstado").value;
    // const agente = document.getElementById("inputAgente").value;
    const btn = document.getElementById("btnAgregar");
    btn.textContent = "Agregar ticket";
    btn.onclick = agregarTicket;

    const datos = {
      titulo,
      descripcion,
      prioridad,
      estado,
      //   agente,
    };

    const response = await axios.put(
      `http://localhost:3000/tickets/${idEditar}`,
      datos,
    );
    obtenerDatos();
  } catch (error) {}
};
obtenerDatos();
