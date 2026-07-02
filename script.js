let numeroAnterior = null;
let operador = null;

function inserir(valor) {
  document.getElementById("visor").value += valor;
}

function limpar() {
  document.getElementById("visor").value = "";
  numeroAnterior = null;
  operador = null;
}

function apagar() {
  let visor = document.getElementById("visor");
  visor.value = visor.value.slice(0, -1);
}

function definirOperacao(operacao) {
  let visor = document.getElementById("visor");

  if (visor.value === "") {
    return;
  }

  numeroAnterior = Number(visor.value);
  operador = operacao;
  visor.value = "";
}

function calcular() {
  let visor = document.getElementById("visor");

  if (visor.value === "" || numeroAnterior === null || operador === null) {
    visor.value = "Erro";
    return;
  }

  let numeroAtual = Number(visor.value);
  let resultado;

  if (operador === "+") {
    resultado = numeroAnterior + numeroAtual;
  } else if (operador === "-") {
    resultado = numeroAnterior - numeroAtual;
  } else if (operador === "*") {
    resultado = numeroAnterior * numeroAtual;
  } else if (operador === "/") {
    if (numeroAtual === 0) {
      visor.value = "Erro";
      return;
    }

    resultado = numeroAnterior / numeroAtual;
  }

  visor.value = resultado;

  numeroAnterior = null;
  operador = null;
}