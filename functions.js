function boaSorte(nomeJogador) {
    alert("Boa sorte, " + nomeJogador);

}

function checkNumber(numeroDigitado, numeroSecreto) {

    if (numeroDigitado < 1 || isNaN(numeroDigitado)) {
        alert("Número inválido! Tente novamente");
        return false;

    }


    if (numeroSecreto == numeroDigitado) {
        alert("Parabéns, você acertou");
        return true;

    }
    else if (numeroDigitado > numeroSecreto) {
        alert("É menor!");
        return false;

    }
    else if (numeroDigitado < numeroSecreto) {
        alert("É maior!");
        return false;
    }
}

function gerarNumeroSecreto(faixa = 10) {

    return parseInt(Math.random() * faixa) + 1;

}