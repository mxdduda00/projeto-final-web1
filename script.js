let quantidadeSelecionada = 0;

let precoInteira = 25;
let precoMeia = 12.50;
let adicionalFileira = 5;

let precoPipocaPequena = 10;
let precoPipocaMedia = 12.99;
let precoPipocaGrande = 15;
let precoRefriPitchula = 6;
let precoRefriLatinha = 8;

let pipocaPequena = 0;
let pipocaMedia = 0;
let pipocaGrande = 0;
let refriPitchula = 0;
let refriLatinha = 0;

function selecionarAssento(id) {

    let assento = document.getElementById(id);
    let estado = assento.getAttribute("class");
    let mensagem = document.getElementById("mensagem");

    if (estado == "assento ocupado") {
        return;
    }

    if (estado == "assento selecionado") {

        let totalPipocas = pipocaPequena + pipocaMedia + pipocaGrande;
        let totalRefrigerantes = refriPitchula + refriLatinha;

        if (totalPipocas > quantidadeSelecionada - 1 ||
            totalRefrigerantes > quantidadeSelecionada - 1) {

            mensagem.textContent = "Reduza a quantidade de alimentos antes de desmarcar este assento.";
            return;
        }

        assento.setAttribute("class", "assento");
        assento.setAttribute("data-tipo", "inteira");
        assento.style.backgroundColor = "blue";

        quantidadeSelecionada = quantidadeSelecionada - 1;

    } else {

        if (quantidadeSelecionada >= 5) {

            mensagem.textContent = "Você pode selecionar apenas cinco assentos.";
            return;
        }

        assento.setAttribute("class", "assento selecionado");
        assento.setAttribute("data-tipo", "inteira");
        assento.style.backgroundColor = "purple";

        quantidadeSelecionada = quantidadeSelecionada + 1;
    }

    mensagem.textContent = "";

    atualizarResumo();
}

function atualizarResumo() {

    let assentos = document.getElementsByClassName("assento");
    let lugaresSelecionados = "";
    let listaIngressos = "";

    for (let i = 0; i < assentos.length; i++) {

        let estado = assentos[i].getAttribute("class");

        if (estado == "assento selecionado") {

            let id = assentos[i].getAttribute("id");
            let tipo = assentos[i].getAttribute("data-tipo");
            let preco = calcularPrecoIngresso(id, tipo);

            if (lugaresSelecionados != "") {

                lugaresSelecionados = lugaresSelecionados + ", ";
            }

            lugaresSelecionados = lugaresSelecionados + id;

            listaIngressos = listaIngressos +
                "<p>" + id + " - " + tipo +
                " - R$ " + formatarValor(preco) +
                " <button type=\"button\" onclick=\"alterarIngresso('" +
                id + "', 'inteira')\">Inteira</button>" +
                " <button type=\"button\" onclick=\"alterarIngresso('" +
                id + "', 'meia')\">Meia</button></p>";
        }
    }

    if (lugaresSelecionados == "") {

        lugaresSelecionados = "Nenhum";
        listaIngressos = "Nenhum ingresso selecionado.";
    }

    document.getElementById("lugares").textContent =
        lugaresSelecionados;

    document.getElementById("quantidade").textContent =
        quantidadeSelecionada;

    document.getElementById("ingressos").innerHTML =
        listaIngressos;

    atualizarAlimentos();
    calcularValorTotal();
}

function calcularPrecoIngresso(id, tipo) {

    let preco = precoInteira;
    let fileira = id[0];

    if (tipo == "meia") {

        preco = precoMeia;
    }

    if (fileira == "E" || fileira == "F" ||
        fileira == "G" || fileira == "H") {

        preco = preco + adicionalFileira;
    }

    return preco;
}

function alterarIngresso(id, tipo) {

    let assento = document.getElementById(id);

    if (tipo != "inteira" && tipo != "meia") {
        return;
    }

    if (assento.getAttribute("class") == "assento selecionado") {

        assento.setAttribute("data-tipo", tipo);

        document.getElementById("mensagem").textContent = "";

        atualizarResumo();
    }
}

function adicionarAlimento(produto) {

    let mensagem = document.getElementById("mensagem");

    let totalPipocas = pipocaPequena + pipocaMedia + pipocaGrande;

    let totalRefrigerantes = refriPitchula + refriLatinha;

    if (quantidadeSelecionada == 0) {

        mensagem.textContent = "Selecione um assento antes de adicionar alimentos.";
        return;
    }

    if (produto == "pipocaPequena" ||
        produto == "pipocaMedia" ||
        produto == "pipocaGrande") {

        if (totalPipocas >= quantidadeSelecionada) {

            mensagem.textContent = "O limite de pipocas foi atingido.";
            return;
        }
    }

    if (produto == "refriPitchula" ||
        produto == "refriLatinha") {

        if (totalRefrigerantes >= quantidadeSelecionada) {

            mensagem.textContent = "O limite de refrigerantes foi atingido.";
            return;
        }
    }

    if (produto == "pipocaPequena") {

        pipocaPequena = pipocaPequena + 1;

    } else if (produto == "pipocaMedia") {

        pipocaMedia = pipocaMedia + 1;

    } else if (produto == "pipocaGrande") {

        pipocaGrande = pipocaGrande + 1;

    } else if (produto == "refriPitchula") {

        refriPitchula = refriPitchula + 1;

    } else if (produto == "refriLatinha") {

        refriLatinha = refriLatinha + 1;
    }

    mensagem.textContent = "";

    atualizarAlimentos();
    calcularValorTotal();
}

function retirarAlimento(produto) {

    if (produto == "pipocaPequena" && pipocaPequena > 0) {

        pipocaPequena = pipocaPequena - 1;

    } else if (produto == "pipocaMedia" && pipocaMedia > 0) {

        pipocaMedia = pipocaMedia - 1;

    } else if (produto == "pipocaGrande" && pipocaGrande > 0) {

        pipocaGrande = pipocaGrande - 1;

    } else if (produto == "refriPitchula" && refriPitchula > 0) {

        refriPitchula = refriPitchula - 1;

    } else if (produto == "refriLatinha" && refriLatinha > 0) {

        refriLatinha = refriLatinha - 1;
    }

    document.getElementById("mensagem").textContent = "";

    atualizarAlimentos();
    calcularValorTotal();
}

function atualizarAlimentos() {

    document.getElementById("pipocaPequena").textContent =
        pipocaPequena;

    document.getElementById("pipocaMedia").textContent =
        pipocaMedia;

    document.getElementById("pipocaGrande").textContent =
        pipocaGrande;

    document.getElementById("refriPitchula").textContent =
        refriPitchula;

    document.getElementById("refriLatinha").textContent =
        refriLatinha;

    let totalPipocas = pipocaPequena + pipocaMedia + pipocaGrande;

    let totalRefrigerantes = refriPitchula + refriLatinha;

    let pipocasRestantes = quantidadeSelecionada - totalPipocas;

    let refrigerantesRestantes = quantidadeSelecionada - totalRefrigerantes;

    let limitePipocas = document.getElementById("limitePipocas");

    let limiteRefrigerantes = document.getElementById("limiteRefrigerantes");

    limitePipocas.textContent =
        "Pipocas: " + totalPipocas + "/" + quantidadeSelecionada;

    limiteRefrigerantes.textContent =
        "Refrigerantes: " + totalRefrigerantes + "/" + quantidadeSelecionada;

    if (totalPipocas >= quantidadeSelecionada) {

        document.getElementById("addPipocaPequena").disabled = true;
        document.getElementById("addPipocaMedia").disabled = true;
        document.getElementById("addPipocaGrande").disabled = true;

        limitePipocas.style.color = "orange";

        if (quantidadeSelecionada == 0) {

            limitePipocas.textContent =
                "Pipocas: 0/0 - Selecione os assentos primeiro.";

        } else {

            limitePipocas.textContent =
                "Pipocas: " + totalPipocas + "/" +
                quantidadeSelecionada + " - Limite atingido!";
        }

    } else {

        document.getElementById("addPipocaPequena").disabled = false;
        document.getElementById("addPipocaMedia").disabled = false;
        document.getElementById("addPipocaGrande").disabled = false;

        limitePipocas.style.color = "lightgreen";

        limitePipocas.textContent =
            "Pipocas: " + totalPipocas + "/" +
            quantidadeSelecionada +
            " - Restam " + pipocasRestantes;
    }

    if (totalRefrigerantes >= quantidadeSelecionada) {

        document.getElementById("addRefriPitchula").disabled = true;
        document.getElementById("addRefriLatinha").disabled = true;

        limiteRefrigerantes.style.color = "orange";

        if (quantidadeSelecionada == 0) {

            limiteRefrigerantes.textContent =
                "Refrigerantes: 0/0 - Selecione os assentos primeiro.";

        } else {

            limiteRefrigerantes.textContent =
                "Refrigerantes: " + totalRefrigerantes + "/" +
                quantidadeSelecionada + " - Limite atingido!";
        }

    } else {

        document.getElementById("addRefriPitchula").disabled = false;
        document.getElementById("addRefriLatinha").disabled = false;

        limiteRefrigerantes.style.color = "lightgreen";

        limiteRefrigerantes.textContent =
            "Refrigerantes: " + totalRefrigerantes + "/" +
            quantidadeSelecionada +
            " - Restam " + refrigerantesRestantes;
    }

    document.getElementById("remPipocaPequena").disabled =
        pipocaPequena == 0;

    document.getElementById("remPipocaMedia").disabled =
        pipocaMedia == 0;

    document.getElementById("remPipocaGrande").disabled =
        pipocaGrande == 0;

    document.getElementById("remRefriPitchula").disabled =
        refriPitchula == 0;

    document.getElementById("remRefriLatinha").disabled =
        refriLatinha == 0;
}

function calcularTotalIngressos() {

    let assentos = document.getElementsByClassName("assento");
    let total = 0;

    for (let i = 0; i < assentos.length; i++) {

        if (assentos[i].getAttribute("class") == "assento selecionado") {

            let id = assentos[i].getAttribute("id");
            let tipo = assentos[i].getAttribute("data-tipo");

            total = total + calcularPrecoIngresso(id, tipo);
        }
    }

    return total;
}

function calcularTotalAlimentos() {

    let total = pipocaPequena * precoPipocaPequena +
                pipocaMedia * precoPipocaMedia +
                pipocaGrande * precoPipocaGrande +
                refriPitchula * precoRefriPitchula +
                refriLatinha * precoRefriLatinha;

    return total;
}

function formatarValor(valor) {

    return valor.toFixed(2).replace(".", ",");
}

function calcularValorTotal() {

    let totalIngressos = calcularTotalIngressos();

    let totalAlimentos = calcularTotalAlimentos();

    let valorTotal = totalIngressos + totalAlimentos;

    document.getElementById("totalIngressos").textContent =
        formatarValor(totalIngressos);

    document.getElementById("totalAlimentos").textContent =
        formatarValor(totalAlimentos);

    document.getElementById("valorTotal").textContent =
        formatarValor(valorTotal);
}

function limparSelecao() {

    let assentos = document.getElementsByClassName("assento");

    for (let i = 0; i < assentos.length; i++) {

        if (assentos[i].getAttribute("class") == "assento selecionado") {

            assentos[i].setAttribute("class", "assento");

            assentos[i].setAttribute("data-tipo", "inteira");

            assentos[i].style.backgroundColor = "blue";
        }
    }

    quantidadeSelecionada = 0;

    pipocaPequena = 0;
    pipocaMedia = 0;
    pipocaGrande = 0;
    refriPitchula = 0;
    refriLatinha = 0;

    document.getElementById("mensagem").textContent = "";

    atualizarResumo();
}

function confirmarReserva() {

    let mensagem = document.getElementById("mensagem");

    if (quantidadeSelecionada == 0) {

        mensagem.textContent =
            "Selecione pelo menos um assento para confirmar a reserva.";

    } else {

        mensagem.textContent =
            "Reserva simulada com sucesso! Valor total: R$ " +
            formatarValor(calcularTotalIngressos() +
            calcularTotalAlimentos()) +
            ". Nenhum pagamento foi realizado.";
    }
}
