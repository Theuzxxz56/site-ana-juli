document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const usuario = document.getElementById('usuario').value;
    const senha = document.getElementById('senha').value;

    const usuarioCorreto = "a droga do amor";
    const senhaCorreta = "xuquinha";

    if (usuario === usuarioCorreto && senha === senhaCorreta) {
        alert("Login realizado com sucesso!");
        window.location.href = "home.html";
    } else {
        alert("Usuário ou senha incorretos!");
    }
});