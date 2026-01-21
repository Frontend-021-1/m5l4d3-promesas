const obtenerDatos = new Promise((resolve, reject) => {
  setTimeout(() => {
    let randomNumber = Math.random();
    console.log('Numero al azar: ', randomNumber);
    let exito = randomNumber > 0.5;

    if (exito) {
      resolve('✅ Datos obtenidos correctamente');
    } else {
      reject('❌ Error al obtener datos');
    }
  }, 2000);
});

obtenerDatos
  // En caso de exito de promesa -> .then()
  .then((resultado) => console.log(resultado))
  // En caso de error de promesa (fallo) -> .catch()
  .catch((error) => console.error(error));
