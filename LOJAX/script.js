const botaoConselho = document.getElementById("botao-conselho");
const conselho = document.getElementById("conselho");

function obterConselhoV1() {
     fetch("https://api.adviceslip.com/advice")
    .then(resposta => resposta.json())
    .then(dados => conselho.textContent = dados.slip.advice)
    .catch(erro => console.log("Erro: ", erro));
}

async function obterConselhoV2() {
    try {
        const dados = await fetch("https://api.adviceslip.com/advice");
        const resposta = await dados.json();

        conselho.textContent = resposta.slip.advice;
    } catch (error) {
        console.log("Erro: ", error);
    }
}

botaoConselho.addEventListener("click", obterConselhoV2);
