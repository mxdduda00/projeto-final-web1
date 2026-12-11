let quantidadeSelecionada = 0;

function selecionarAssento(id) {

    let assento = document.getElementById(id);
    let estado = assento.getAttribute("class");
    let mensagem = document.getElementById("mensagem");

    if (estado == "assento ocupado") {
        return;
    }

    if (estado == "assento selecionado") {

        assento.setAttribute("class", "assento");
        assento.style.backgroundColor = "blue";

        quantidadeSelecionada = quantidadeSelecionada - 1;

    } else {

        if (quantidadeSelecionada >= 5) {
            mensagem.textContent = "Você pode selecionar apenas cinco assentos.";
            return;
        }

        assento.setAttribute("class", "assento selecionado");
        assento.style.backgroundColor = "purple";

        quantidadeSelecionada = quantidadeSelecionada + 1;
    }

    mensagem.textContent = "";

    atualizarResumo();
}

function atualizarResumo() {

    let assentos = document.getElementsByClassName("assento");
    let lugaresSelecionados = "";

    for (let i = 0; i < assentos.length; i++) {

        let estado = assentos[i].getAttribute("class");

        if (estado == "assento selecionado") {

            if (lugaresSelecionados != "") {
                lugaresSelecionados = lugaresSelecionados + ", ";
            }

            lugaresSelecionados = lugaresSelecionados + assentos[i].getAttribute("id");
        }
    }

    if (lugaresSelecionados == "") {
        lugaresSelecionados = "Nenhum";
    }

    document.getElementById("lugares").textContent = lugaresSelecionados;

    document.getElementById("quantidade").textContent = quantidadeSelecionada;
}
