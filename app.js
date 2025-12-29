class Cronometro {
  constructor() {
    // Guarda el momento exacto en que se crea el objeto
    this.inicio = Date.now();
  }

  // Muestra minutos y segundos transcurridos
  mostrarTiempo() {
    const ahora = Date.now();
    const diferencia = ahora - this.inicio;

    const segundosTotales = Math.floor(diferencia / 1000);
    const minutos = Math.floor(segundosTotales / 60);
    const segundos = segundosTotales % 60;

    console.log(`Tiempo: ${minutos} min ${segundos} seg`);
    document.getElementById("tiempo").innerText =
      `Tiempo: ${minutos} min ${segundos} seg`;
  }

  // Reinicia el cronómetro
  reiniciar() {
    this.inicio = Date.now();
    console.log("Cronómetro reiniciado");
    document.getElementById("tiempo").innerText = "Cronómetro reiniciado";
  }
}

// Objeto cronómetro
const cronometro = new Cronometro();

// Funciones para los botones
function mostrarTiempo() {
  cronometro.mostrarTiempo();
}

function reiniciar() {
  cronometro.reiniciar();
}


class Sumatoria {
  constructor(base) {
    this.base = base;
    this.actual = 0;

    // Primera línea generada por el constructor
    console.log(`Base aleatoria: ${this.base}`);
    document.getElementById("sumatoria").innerText =
      `Base aleatoria: ${this.base}`;
  }

  sumar() {
    this.actual += this.base;

    console.log(`Resultado: ${this.actual}`);
    document.getElementById("sumatoria").innerText +=
      `\nResultado: ${this.actual}`;
  }
}

// Número aleatorio entre 1 y 10
const numeroBase = Math.floor(Math.random() * 10) + 1;

// Objeto Sumatoria
const sumatoria = new Sumatoria(numeroBase);

// Función para el botón
function ejecutarSumatoria() {
  sumatoria.sumar();
}
