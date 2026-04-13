let campoNome = document.querySelector("#nome");
let campoEmail = document.querySelector("#email");
let campoMensagem = document.querySelector("#mensagem");
let resultado = document.querySelector("#resultado");

let botao = document.querySelector("#btnEnviar");

botao.addEventListener("click", function() {
    let nome = campoNome.value;
    let email = campoEmail.value;
    let mensagem = campoMensagem.value;

    if (nome === "" || email === "") {
        resultado.textContent = "⚠️ Preencha nome e e-mail!";
        resultado.style.color = "red";
        resultado.style.display = "block";
    } else {
        resultado.textContent = `✅ Obrigado, ${nome}! Sua mensagem foi enviada.`;
        resultado.style.color = "green";
        resultado.style.display = "block";
    }
});