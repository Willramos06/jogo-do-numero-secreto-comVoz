let listaDeNumeroSorteados = [];
let numeroSecreto = gerarNumeroAleatorio();
let tentativas = 1;

function exibirTextoNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate:1.2} );
};

function textoInicial() {
    exibirTextoNaTela('h1', 'Jogo do número secreto');
    exibirTextoNaTela('p', 'Escolha um número de 0 a 10');
    
}
textoInicial()

function verificarChute() {
    let chute = document.querySelector('input').value

    if (chute == numeroSecreto) {
        let palavraTentativas = tentativas > 1 ? 'tentativas' : 'tentativa'
        let mensagemTentativas = `Parabéns você acertou o numero Secreto em ${tentativas} ${palavraTentativas}`
        exibirTextoNaTela('h1', 'Acertou!');
        exibirTextoNaTela('p', mensagemTentativas);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if (chute > numeroSecreto) {
            exibirTextoNaTela('p', 'O número secreto é menor');
        } else {
            exibirTextoNaTela('p', 'O número secreto é maior');
        }
        tentativas++;
        limparTela()
    }
};

function gerarNumeroAleatorio() {
    let numeroEscolhido = parseInt(Math.random()* 10 + 1);
    if (listaDeNumeroSorteados.includes(numeroEscolhido)) {
        return gerarNumeroAleatorio();
    } else {
        console.log(listaDeNumeroSorteados)
        listaDeNumeroSorteados.push(numeroEscolhido)
        return numeroEscolhido;
    }
};

function limparTela() {
    chute = document.querySelector('input')
    chute.value = '';
}

function reiniciarJogo() {
    numeroSecreto = gerarNumeroAleatorio();
    limparTela()
    tentativas = 1;
    textoInicial()
    document.getElementById('reiniciar').setAttribute('disabled', true);
}


/*
Crie uma função que mostre na tela a área e o perímetro de uma sala retangular, utilizando altura e largura que serão dadas como parâmetro.
let altura = 10;
let largura = 20; 
function areaPerimetro(altura, largura) {
    
    let area = altura * largura;
    let perimetro = 2 * (altura + largura);
    
    console.log(`Área da sala: ${area} metros quadrados`);
    console.log(`Perímetro da sala: ${perimetro} metros`);
}

areaPerimetro(altura, largura);

*/

/*
rie uma função que converte um valor em dólar, passado como parâmetro, e retorna o valor equivalente em reais. Para isso, considere a cotação do dólar igual a R$ 4,80.
function converteDolar(valorEmDolar) {
    let cotacaoEmDolar = 4.80
    let valorEmReal = valorEmDolar * cotacaoEmDolar
    return valorEmReal.toFixed(2)
};
let valorEmDolar = 100;
let resultado = converteDolar(valorEmDolar);
console.log(resultado);
*/

/*
Crie uma função que calcule o valor do fatorial de um número passado como parâmetro.
function calculaFatorial(numero) {
    if (numero === 0 || numero === 1)
        return 1;

    fatorial = 1;
    for (let i = 2; i <= numero ;i++) {
        fatorial *= i;
    }
    return fatorial
}
    numero = 5
    let resultado = calculaFatorial(numero)
    console.log(`O fatorial do numero ${numero} é ${resultado}`)
*/


/* 
*/

/* 

Crie uma função que exiba um alerta com a mensagem: Eu amo JS, sempre que o botão Alerta for pressionado.
function verificarChute() {
    console.log('o botão foi clicado')
    alert('Eu amo JS')
}
    Altere o conteúdo da tag h1 com document.querySelector e atribua o seguinte texto: Hora do Desafio.
    let titulo = document.querySelector('h1');
titulo.innerHTML = 'Hora do desafio';

Crie uma função que é executada quando o botão prompt é clicado, perguntando o nome de uma cidade do Brasil. Em seguida, exiba um alerta com a mensagem concatenando a resposta com o texto: Estive em {cidade} e lembrei de você.
function verificarChute() {
    let city = prompt('diga o nome de uma cidade do Brasil')
    alert(`Estive em ${city} e lembrei de você`)
}

Ao clicar no botão soma, peça 2 números inteiros e exiba o resultado da soma em um alerta.
function verificarChute() {
    let valor1 = parseInt(prompt('Fale um número'));
    let valor2 = parseInt(prompt('Fale um número'));
    let resultado = valor1 + valor2;
    alert('O resultado é: ' + resultado);
}
*/

/*

*/