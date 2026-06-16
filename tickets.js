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
        <td><button class="btn btn-warning" id="btnEditar"><i class="fa-solid fa-edit"></i></button></td>
        <td><button class="btn btn-danger" id="btnEliminar"><i class="fa-solid fa-trash"></i></button></td>
        
      `;
      tbody.appendChild(tr);
    });
  } catch (error) {
    console.error("Error al obtener los datos:", error);
  }
};

obtenerDatos();
