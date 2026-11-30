
// Seleciona o botão e a área dos contatos
const botaoContatos = document.getElementById("botaoContatos");
const listaContatos = document.getElementById("listaContatos");

// Função para mostrar ou esconder os contatos
function alternarContatos() {

    if (listaContatos.hidden) {

        listaContatos.hidden = false;
        botaoContatos.textContent = "Ocultar contatos";

    } else {

        listaContatos.hidden = true;
        botaoContatos.textContent = "Ver meus contatos";

    }

}

// Evento de clique no botão
if (botaoContatos && listaContatos) {
    botaoContatos.addEventListener("click", alternarContatos);
}
