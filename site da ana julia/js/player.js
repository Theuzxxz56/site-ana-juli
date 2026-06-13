const playlist = [
    "../musicas/musica1.mp3",
    "../musicas/musica2.mp3",
    "../musicas/musica3.mp3"
];

const musica = document.getElementById("musica");
if (localStorage.getItem("pausarMusica") === "true") {
    musica.pause();
}

let atual = Number(localStorage.getItem("musicaAtual")) || 0;
let tempo = Number(localStorage.getItem("tempoMusica")) || 0;

musica.src = playlist[atual];

musica.addEventListener("loadedmetadata", () => {
    musica.currentTime = tempo;
});

setInterval(() => {
    localStorage.setItem("tempoMusica", musica.currentTime);
    localStorage.setItem("musicaAtual", atual);
}, 1000);

musica.addEventListener("ended", () => {
    atual = (atual + 1) % playlist.length;

    localStorage.setItem("musicaAtual", atual);
    localStorage.setItem("tempoMusica", 0);

    musica.src = playlist[atual];
    musica.play();
});

function iniciarMusica() {
    musica.play();
    localStorage.setItem("musicaLigada", "true");
    document.removeEventListener("click", iniciarMusica);
}

document.addEventListener("click", iniciarMusica);

if (
    localStorage.getItem("musicaLigada") === "true" &&
    localStorage.getItem("pausarMusica") !== "true"
) {
    musica.play().catch(() => {});
}