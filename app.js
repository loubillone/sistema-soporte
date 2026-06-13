const obtenerDatosAsincronicos = async () => {
  try {
    const respuesta = await fetch("http://127.0.0.1:5500/db.json");
    const data = await respuesta.json();
    console.log(data);
  } catch (error) {
    console.error("Error al obtener los datos:", error);
  }
};

obtenerDatosAsincronicos();
