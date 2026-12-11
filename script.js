function selecionarAssento(id) {

    let assento = document.getElementById(id);
    let estado = assento.getAttribute("class");

    if (estado == "assento ocupado") {
        return;
    }

    if (estado == "assento selecionado") {
        assento.setAttribute("class", "assento");
        assento.style.backgroundColor = "blue";
    } else {
        assento.setAttribute("class", "assento selecionado");
        assento.style.backgroundColor = "purple";
    }
}
