const obtenerAgentes = async () => {
  try {
    const response = await axios.get("http://localhost:3000/agentes");
    const agentes = response.data;
    console.log(agentes);
    const tbody = document.getElementById("tablaAgentes");

    agentes.forEach((agente) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
    <td>${agente.id}</td>
    <td>${agente.nombre}</td>
    <td>${agente.especialidad}</td>
    <td> </td>
    <td>
      <button onclick="inputsEditar('${agente.id}', '${agente.nombre}', '${agente.especialidad}')" class="btn btn-warning">Editar</button>
      <button onclick="eliminarAgente('${agente.id}')" class="btn btn-danger">Eliminar</button>
    </td>
  `;
      tbody.appendChild(tr);
    });
  } catch (error) {
    console.error("Error al obtener agentes:", error);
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
    const response = await axios.delete(`http://localhost:3000/agentes/${id}`);
    obtenerAgentes();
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

    const response = await axios.put(
      `http://localhost:3000/agentes/${IdEditar}`,
      datos,
    );
    obtenerAgentes();
  } catch (error) {
    console.log(error);
  }
};
document.getElementById("btnAgregar").onclick = crearAgente;
obtenerAgentes();
