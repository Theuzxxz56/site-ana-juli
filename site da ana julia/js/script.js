// Botão "Entrar" — vai para a página de login
document.querySelector('.btn-entrar').addEventListener('click', () => {
  window.location.href = 'login.html';
});

// Botão "Assista o mês grátis" — também vai para o login
document.querySelector('.btn-cta').addEventListener('click', () => {
  window.location.href = 'login.html';
});

// Música começa no primeiro clique em qualquer lugar do site
const musica = document.getElementById("musica");

document.addEventListener("click", () => {
  musica.play();
}, { once: true });