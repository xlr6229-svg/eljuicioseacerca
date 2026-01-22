const cajamusical = document.getElementById("cajamusical");
const risaniño = document.getElementById("risaniño");
const container = document.getElementById("container");

function startTeaser() {
    // Música de fondo en loop
    cajamusical.volume = 0.05; // muy suave
    cajamusical.play();

    // Comenzar mostrar frases
    mostrarFrase();

    // Risas esporádicas
    reproducirRisa();
}

// Evento para desbloquear audio con un click
document.body.addEventListener("click", () => {
    startTeaser();
}, {once: true});

// Función para reproducir risas esporádicas
function reproducirRisa() {
    risaniño.volume = 0.2 + Math.random()*0.3;
    risaniño.play();
    setTimeout(reproducirRisa, 10000 + Math.random()*20000); // cada 10-30s
}
