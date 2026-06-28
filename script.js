function inserir(valor) {
    document.getElementById('visor').value += valor;
}

function limpar() {
    document.getElementById("visor").value = "";
}

function apagar(){
    let visor = document.getElementById("visor");
    visor.value = visor.value.slice(0, -1);
}

function calcular() {
    let visor = document.getElementById("visor");

    try {
        visor.value = eval(visor.value);
      } catch {
        visor.value = "Erro";
    }
}