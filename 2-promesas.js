/* 
  1. Programar promesa que ejecute un setTimeout simulando una petición a una API.
  El callback resolve, entregará un objeto de la clase Persona con sus datos
*/

class Persona {
  constructor(nombre, apellido, edad, ciudad) {
    this.nombre = nombre;
    this.apellido = apellido;
    this.edad = edad;
    this.ciudad = ciudad;
  }
}

const simularPeticion = new Promise((resolve, reject) => {
  setTimeout(() => {
    let nuevaPersona = new Persona('Juan', 'Pérez', 23, 'Talca');
    // let nuevaPersona = null;
    if (nuevaPersona !== null) {
      resolve(nuevaPersona);
    } else {
      reject('Error al buscar los datos de la persona.');
    }
  }, 2000);
});

simularPeticion
  .then((resultado) => console.log(resultado))
  .catch((error) => console.error(error));

/* 
  2. Programar promesa que retorne la hora del sistema o un error dependiendo de los segundos actuales.
    - Son más de 30:
      - Si es numero par, resolver con hora actual
      - Si es numero impar, resolver con error
    - Son 30 o menos:
      - Si es impar, resolver con hora actual
      - Si es par, resolver con error
*/

const pedirHora = new Promise((resolve, reject) => {
  const date = new Date();
  const hour = date.getHours();
  const minutes = date.getMinutes();

  if (minutes > 30) {
    // Si es par, resuelve con hora actual
    if (minutes % 2 === 0) {
      resolve(`Hora actual del sistema: ${hour}:${minutes}`);
    } else {
      // Si es impar, resuelve con error
      reject('Error: Hora actual con minutos mayor a 30 e impares');
    }
  } else {
    // Si es impar, resuelve con hora actual
    if (minutes % 2 !== 0) {
      resolve(`Hora actual del sistema: ${hour}:${minutes}`);
    } else {
      reject('Error: Hora actual con minutos menor a 30 y pares');
    }
  }
});

pedirHora
  .then((result) => console.log(result))
  .catch((error) => console.error(error));

/* 
  3. Programar promesa que ejecute un bloque de código que haga lento el navegador
*/

console.log('INICIO: El profe entra en la sala');

const promesaPesada = new Promise((resolve, reject) => {
  console.log('Dentro de la promesa...Esto se pondrá lento');
  console.log('El navegador se va a congelar ahora...No desesperes'); // si intentamos seleccionar texto, no podremos

  // Bloqueo sincrono

  const tiempoInicio = Date.now();
  let tiempoActual = tiempoInicio;

  while (tiempoActual < tiempoInicio + 5000) {
    // Computador: no hagas nada, actualiza la hora y sigue...
    // Esto va a ocupar el 100% de la atención del hilo principal
    tiempoActual = Date.now();
  }

  // Cuando termine el bucle, se resuelve la promesa
  resolve('Trabajo pesado terminado!');
});

promesaPesada.then((mensaje) => {
  console.log('THEN ->', mensaje);
});

console.log('Drop the mic');
