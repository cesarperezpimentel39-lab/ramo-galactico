
const universo = document.querySelector(".universo");
const ramo = document.getElementById("ramo");

/* =================================
   ESTRELLAS
================================= */

function crearEstrellas() {
    for (let i = 0; i < 180; i++) {
        const estrella = document.createElement("div");
        estrella.classList.add("estrella");

        estrella.style.left = Math.random() * 100 + "%";
        estrella.style.top = Math.random() * 100 + "%";

        const tamano = Math.random() * 3 + 1;

        estrella.style.width = tamano + "px";
        estrella.style.height = tamano + "px";

        estrella.style.animationDuration = (Math.random() * 3 + 2) + "s";
        estrella.style.animationDelay = Math.random() * 5 + "s";

        universo.appendChild(estrella);
    }
}

crearEstrellas();

/* =================================
   ENVOLTURA
================================= */

const envoltura = document.createElement("div");
envoltura.classList.add("envoltura");
ramo.appendChild(envoltura);

/* =================================
   TALLOS DEL RAMO
================================= */

const tallosRamo = document.createElement("div");
tallosRamo.classList.add("tallos-ramo");

for (let i = 0; i < 9; i++) {
    const tallo = document.createElement("div");
    tallo.classList.add("tallo-unido");
    tallo.style.setProperty("--desplazamiento", (i - 4) * 7 + "px");
    tallosRamo.appendChild(tallo);
}

ramo.appendChild(tallosRamo);

/* =================================
   HOJAS DEL RAMO
================================= */

const hojasRamo = document.createElement("div");
hojasRamo.classList.add("hojas-ramo");

for (let i = 0; i < 6; i++) {
    const hoja = document.createElement("div");
    hoja.classList.add("hoja-ramo");
    hoja.style.setProperty("--giro-hoja", (i % 2 === 0 ? -35 : 35) + "deg");
    hoja.style.left = (35 + i * 48) + "px";
    hojasRamo.appendChild(hoja);
}

ramo.appendChild(hojasRamo);

/* =================================
   POSICIONES DE LAS NUEVE ROSAS
================================= */

const posiciones = [
    { x: 0, y: 48, escala: 0.90 },
    { x: 65, y: 8, escala: 0.95 },
    { x: 130, y: 0, escala: 1 },
    { x: 195, y: 8, escala: 0.95 },
    { x: 260, y: 48, escala: 0.90 },
    { x: 32, y: 100, escala: 0.88 },
    { x: 97, y: 92, escala: 0.95 },
    { x: 162, y: 92, escala: 0.95 },
    { x: 227, y: 100, escala: 0.88 }
];

/* =================================
   CREAR CADA ROSA
================================= */

posiciones.forEach((posicion) => {
    const rosa = document.createElement("div");
    rosa.classList.add("rosa");

    rosa.style.left = posicion.x + "px";
    rosa.style.top = posicion.y + "px";
    rosa.style.setProperty("--escala", posicion.escala);

    const flor = document.createElement("div");
    flor.classList.add("flor");

    const capas = [
        { clase: "capa-externa", cantidad: 12, radio: 17 },
        { clase: "capa-media", cantidad: 9, radio: 11 },
        { clase: "capa-interna", cantidad: 7, radio: 6 }
    ];

    capas.forEach((capa, indiceCapa) => {
        for (let i = 0; i < capa.cantidad; i++) {
            const petalo = document.createElement("span");
            petalo.classList.add("petalo", capa.clase);

            const angulo = (360 / capa.cantidad) * i + (indiceCapa * 18);

            petalo.style.setProperty("--giro", angulo + "deg");
            petalo.style.setProperty("--radio", capa.radio + "px");

            flor.appendChild(petalo);
        }
    });

    /* CENTRO ENROLLADO */

    const centro = document.createElement("div");
    centro.classList.add("centro");

    const espiral = document.createElement("div");
    espiral.classList.add("espiral-rosa");

    for (let i = 0; i < 5; i++) {
        const petaloCentro = document.createElement("span");
        petaloCentro.classList.add("petalo-centro");

        petaloCentro.style.setProperty("--giro-centro", (i * 72) + "deg");
        petaloCentro.style.setProperty("--radio-centro", (8 - i * 1.2) + "px");

        espiral.appendChild(petaloCentro);
    }

    centro.appendChild(espiral);
    flor.appendChild(centro);

    rosa.appendChild(flor);
    ramo.appendChild(rosa);
});

/* =================================
   MOÑO ROJO
================================= */

const mono = document.createElement("div");
mono.classList.add("mono");

mono.innerHTML = `
    <div class="lazo izquierdo"></div>
    <div class="lazo derecho"></div>
    <div class="nudo"></div>
    <div class="cola izquierda"></div>
    <div class="cola derecha"></div>
`;

ramo.appendChild(mono);

/* =================================
   DESTELLOS AL TOCAR LAS ROSAS
================================= */

function crearDestellos(rosa) {

    const rect = rosa.getBoundingClientRect();
    const rectUniverso = universo.getBoundingClientRect();

    for (let i = 0; i < 12; i++) {

        const destello = document.createElement("div");
        destello.classList.add("destello-rosa");

        destello.textContent = "✨";

        destello.style.left =
            (rect.left - rectUniverso.left + rect.width / 2) + "px";

        destello.style.top =
            (rect.top - rectUniverso.top + rect.height / 2) + "px";

        destello.style.setProperty(
            "--direccion-x",
            (Math.random() * 140 - 70) + "px"
        );

        destello.style.setProperty(
            "--direccion-y",
            (Math.random() * 140 - 70) + "px"
        );

        universo.appendChild(destello);

        destello.addEventListener("animationend", () => {
            destello.remove();
        });
    }
}

/* ACTIVAR LOS DESTELLOS EN CADA ROSA */

document.querySelectorAll(".rosa").forEach(rosa => {

    rosa.style.cursor = "pointer";

    rosa.addEventListener("click", () => {
        crearDestellos(rosa);
    });

});

/* =================================
   PARTÍCULAS MÁGICAS
================================= */

function crearParticulas() {
    for (let i = 0; i < 35; i++) {
        const particula = document.createElement("div");
        particula.classList.add("particula");

        particula.style.left = Math.random() * 100 + "%";
        particula.style.top = (55 + Math.random() * 45) + "%";

        const tamano = Math.random() * 5 + 2;

        particula.style.width = tamano + "px";
        particula.style.height = tamano + "px";

        particula.style.animationDuration = (Math.random() * 4 + 3) + "s";
        particula.style.animationDelay = Math.random() * 5 + "s";

        universo.appendChild(particula);
    }
}

/* =================================
   LLUVIA DE PÉTALOS ROJOS
================================= */

function crearPetaloCaida() {

    const petalo = document.createElement("div");

    petalo.classList.add("petalo-caida");

    petalo.style.left = Math.random() * 100 + "%";

    petalo.style.animationDuration =
        (Math.random() * 5 + 5) + "s";

    petalo.style.animationDelay =
        Math.random() * 2 + "s";

    universo.appendChild(petalo);

    petalo.addEventListener("animationend", () => {
        petalo.remove();
    });
}

setInterval(crearPetaloCaida, 650);

crearParticulas();

/* =================================
   LLUVIA DE CORAZONES
================================= */

function crearLluviaCorazones() {
    for (let i = 0; i < 30; i++) {
        const corazon = document.createElement("div");

        corazon.classList.add("corazon-lluvia");
        corazon.textContent = "❤️";

        corazon.style.left = Math.random() * 100 + "%";
        corazon.style.fontSize = (Math.random() * 20 + 15) + "px";

        corazon.style.animationDuration = (Math.random() * 3 + 3) + "s";
        corazon.style.animationDelay = Math.random() * 1.5 + "s";

        universo.appendChild(corazon);

        corazon.addEventListener("animationend", () => {
            corazon.remove();
        });
    }
}

/* =================================
   BOTÓN DE LA SORPRESA
================================= */

const botonSorpresa = document.getElementById("boton-sorpresa");
const sorpresa = document.getElementById("sorpresa");

if (botonSorpresa && sorpresa) {
    botonSorpresa.addEventListener("click", () => {
        sorpresa.classList.toggle("mostrar");

        if (sorpresa.classList.contains("mostrar")) {
            botonSorpresa.textContent = "Cerrar sorpresa ❤️";
            crearLluviaCorazones();
        } else {
            botonSorpresa.textContent = "Toca aquí ❤️";
        }
    });
} else {
    console.error("No se encontró el botón o el elemento de sorpresa.");
}

/* =================================
   ABRIR EL UNIVERSO
================================= */

const pantallaInicio = document.getElementById("pantalla-inicio");
const botonAbrirUniverso = document.getElementById("abrir-universo");

botonAbrirUniverso.addEventListener("click", () => {

    pantallaInicio.classList.add("ocultar");

    iniciarMelodia();

});

/* =================================
   MELODÍA ROMÁNTICA
================================= */

let contextoAudio;
let intervaloMelodia;

function iniciarMelodia() {

    if (contextoAudio) return;

    contextoAudio = new AudioContext();

    const volumen = contextoAudio.createGain();
    volumen.gain.value = 0.07;
    volumen.connect(contextoAudio.destination);

    const notas = [
        523.25, 659.25, 783.99, 659.25,
        587.33, 392.00, 440.00, 523.25
    ];

    function reproducirFrase() {

        notas.forEach((frecuencia, i) => {

            const inicio = contextoAudio.currentTime + i * 0.65;

            const sonido = contextoAudio.createOscillator();
            const volumenNota = contextoAudio.createGain();

            sonido.type = "sine";
            sonido.frequency.value = frecuencia;

            volumenNota.gain.setValueAtTime(0.0001, inicio);
            volumenNota.gain.exponentialRampToValueAtTime(0.8, inicio + 0.08);
            volumenNota.gain.exponentialRampToValueAtTime(0.0001, inicio + 0.58);

            sonido.connect(volumenNota);
            volumenNota.connect(volumen);

            sonido.start(inicio);
            sonido.stop(inicio + 0.6);

        });
    }

    reproducirFrase();

    intervaloMelodia = setInterval(reproducirFrase, 6500);
}

/* =================================
   ESTRELLAS FUGACES
================================= */

function crearEstrellaFugaz() {

    const estrella = document.createElement("div");

    estrella.classList.add("estrella-fugaz");

    estrella.style.top = (Math.random() * 55 + 5) + "%";
    estrella.style.left = (Math.random() * 65 + 10) + "%";

    universo.appendChild(estrella);

    estrella.addEventListener("animationend", () => {
        estrella.remove();
    });
}

/* UNA ESTRELLA FUGAZ CADA CIERTO TIEMPO */

setInterval(() => {

    crearEstrellaFugaz();

}, 4500);
