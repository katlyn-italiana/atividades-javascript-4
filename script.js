alert("Exercício 41: Contagem Crescente");
let i41 = 1;
let numeros41 = [];
while (i41 <= 10) {
    numeros41.push(i41);
    console.log("Contagem:", i41);
    i41++;
}
alert("Ex 41 - Os números de 1 a 10 são: " + numeros41.join(", "));


let num42 = -1;
while (num42 <= 0) {
    num42 = Number(prompt("Ex 42 - Peça um Número Positivo\nDigite um número (deve ser maior que 0):"));
    if (num42 <= 0) {
        alert("Ops! O número " + num42 + " não é positivo. Tente novamente.");
    }
}
alert("Boa! O número " + num42 + " é positivo. Saindo do exercício...");
console.log("Número positivo digitado:", num42);


let secreto43 = 43;
let chute43 = 0;
while (chute43 !== secreto43) {
    chute43 = Number(prompt("Ex 43 - Jogo de Adivinhação\nQual é o número secreto? (Dica: é a resposta para tudo!)"));

    if (chute43 !== secreto43) {
        alert("Errado! O número " + chute43 + " não é o secreto. Tente de novo!");
    }
}
alert("PARABÉNS! Você descobriu o número secreto: " + secreto43);
console.log("Jogo finalizado. O usuário acertou:", secreto43);


let soma44 = 0;
let num44 = 0;
while (true) {
    let entrada44 = prompt("Ex 44 - Somador\nDigite UM número por vez e clique em OK\n(Digite -1 para ver o total e sair):");
    if (entrada44 === null) break;
    let valorConvertido = Number(entrada44);
    if (isNaN(valorConvertido)) {
        alert("Erro: Por favor, digite apenas números (Ex: 5). Não use sinais de + ou letras.");
        continue;
    }
    if (valorConvertido === -1) {
        break;
    }
    soma44 += valorConvertido;
    console.log("Número somado:", valorConvertido, "| Total atual:", soma44);
}
alert("Ex 44 - Programa encerrado!\nA soma total dos números digitados foi: " + soma44);


let resposta45 = "";
while (resposta45 !== "s" && resposta45 !== "n") {
    resposta45 = prompt("Ex 45 - Validação\nVocê gosta de programação? (s/n)").toLowerCase();
    if (resposta45 !== "s" && resposta45 !== "n") {
        alert("Resposta inválida! Por favor, digite apenas 's' para Sim ou 'n' para Não.");
    }
}
if (resposta45 === "s") {
    alert("Que bom! Programação é incrível. 💻");
} else {
    alert("Entendo! Cada um tem seus gostos. 😊");
}
console.log("Resposta final do Ex 45:", resposta45);




let base46 = Number(prompt("Ex 46 - Potência\nDigite a base (o número que será multiplicado):"));
let expoente46 = Number(prompt("Ex 46 - Potência\nDigite o expoente (quantas vezes quer multiplicar):"));

let resultado46 = 1;
let contador46 = 0;
while (contador46 < expoente46) {
    resultado46 = resultado46 * base46;
    contador46++;
}
alert("Ex 46 - Resultado:\n" + base46 + " elevado a " + expoente46 + " é igual a: " + resultado46);
console.log("Potência calculada:", resultado46);




let i47 = 0;
let pares47 = "";
while (i47 <= 20) {
    pares47 += i47 + " ";
    i47 += 2;
}

alert("Ex 47 - Números pares de 0 a 20:\n" + pares47);
console.log("Pares encontrados:", pares47);





let soma48 = 0;
let contador48 = 0;
while (true) {
    let entrada48 = prompt("Ex 48 - Média da Turma\nDigite a nota do aluno\n(Ou um número NEGATIVO para encerrar):");
    if (entrada48 === null || entrada48 === "") {
        break;
    }

    let nota48 = Number(entrada48);
    if (nota48 < 0) {
        break;
    }
    if (!isNaN(nota48)) {
        soma48 += nota48;
        contador48++;
    }
}
if (contador48 > 0) {
    let media48 = soma48 / contador48;
    alert("Ex 48 - Média Final: " + media48.toFixed(1));
} else {
    alert("Ex 48 - Nenhuma nota válida foi digitada.");
}



let num49 = Number(prompt("Ex 49 - Fatorial\nDigite um número para calcular o fatorial:"));
let resultado49 = 1;
let i49 = num49;
while (i49 > 1) {
    resultado49 *= i49;
    i49--;
}
alert("Ex 49 - O fatorial de " + num49 + " é: " + resultado49);
console.log("Fatorial calculado:", resultado49);




let n50 = Number(prompt("Ex 50 - Fibonacci\nQuantos termos da sequência você deseja ver?"));
let termo1 = 0;
let termo2 = 1;
let contador50 = 0;
let sequencia50 = "";
while (contador50 < n50) {
    sequencia50 += termo1 + " ";
    let proximoTermo = termo1 + termo2;
    termo1 = termo2;
    termo2 = proximoTermo;
    contador50++;
}
alert("Ex 50 - Os " + n50 + " primeiros termos são:\n" + sequencia50);
console.log("Sequência gerada:", sequencia50);




let dividendo51 = Number(prompt("Ex 51 - Divisão\nDigite o número que quer dividir (ex: 10):"));
let divisor51 = Number(prompt("Ex 51 - Divisão\nDigite o divisor (ex: 2):"));
let copiaDividendo51 = dividendo51;
let quociente51 = 0;
while (dividendo51 >= divisor51) {
    dividendo51 = dividendo51 - divisor51;
    quociente51++;
}
alert("Ex 51 - Resultado:\n" + copiaDividendo51 + " dividido por " + divisor51 + " é igual a: " + quociente51 + "\nSobra de resto: " + dividendo51);
console.log("Resultado da divisão inteira:", quociente51);




let entrada52 = prompt("Ex 52 - Maior e Menor\nDigite o primeiro número (ou 0 para parar):");
if (entrada52 === null || entrada52 === "") {
    alert("Exercício cancelado.");
} else {
    let num52 = Number(entrada52);

    if (num52 === 0) {
        alert("Você digitou 0 de primeira!");
    } else {
        let maior52 = num52;
        let menor52 = num52;

        while (num52 !== 0) {
            if (num52 > maior52) maior52 = num52;
            if (num52 < menor52) menor52 = num52;

            let proximaEntrada = prompt("Ex 52 - Maior: " + maior52 + " | Menor: " + menor52 + "\nDigite outro número (OU DIGITE 0 PARA SAIR):");


            if (proximaEntrada === null || proximaEntrada === "") {
                break;
            }

            num52 = Number(proximaEntrada);
        }

        alert("Ex 52 Finalizado!\nMaior: " + maior52 + "\nMenor: " + menor52);
    }
}


let saldo53 = 500;
while (saldo53 > 0) {
    let entrada53 = prompt("Ex 53 - CAIXA ELETRÔNICO\nSaldo atual: R$" + saldo53 + "\nQuanto deseja sacar? (Digite 0 para encerrar)");
    z
    if (entrada53 === null || entrada53 === "0" || entrada53 === "") {
        break;
    }

    let saque53 = Number(entrada53);

    if (saque53 > saldo53) {
        alert("Saque negado! Seu saldo é de apenas R$" + saldo53 + ".\nPor favor, peça um valor menor ou igual ao saldo.");
    } else if (saque53 <= 0) {
        alert("Valor inválido! Digite um número positivo.");
    } else {

        saldo53 -= saque53;
        alert("Saque de R$" + saque53 + " realizado com sucesso!\nSaldo restante: R$" + saldo53);
    }
}

alert("Saindo do sistema... Saldo final: R$" + saldo53);
console.log("Sistema bancário encerrado. Saldo:", saldo53);





let vetor54 = [];
let i54 = 0;

while (i54 < 5) {
    let numero54 = Number(prompt("Ex 54 - Vetor\nDigite o número para a posição " + (i54 + 1) + " de 5:"));
    vetor54.push(numero54);
    i54++;
}
alert("Ex 54 - Vetor preenchido com sucesso!\nOs números digitados foram: " + vetor54.join(", "));
console.log("Conteúdo do vetor:", vetor54);


let listaNomes55 = [];
let nome55 = "";

while (nome55.toLowerCase() !== "fim") {
    nome55 = prompt("Ex 55 - Cadastro\nDigite um nome para a lista\n(Ou digite 'fim' para encerrar):");
    if (nome55 === null) break;
    if (nome55.toLowerCase() !== "fim" && nome55 !== "") {
        listaNomes55.push(nome55);
        console.log("Nome adicionado:", nome55);
    }
}

alert("Ex 55 - Cadastro encerrado!\nNomes cadastrados: " + listaNomes55.join(", "));
console.log("Lista completa:", listaNomes55);


