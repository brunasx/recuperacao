//Se 1 - Peça uma temperatura em graus Celsius e converta para Fahrenheit usando a fórmula: F = (9 * C + 160) / 5. OK
//Se 2 - Peça dois números e diga qual é o maior. OK
//Se 3 - Peça o peso de 5 pessoas e calcule a média dos pesos. (Utilize estrutura de repetição) OK ------------
//Se 4 - Peça três números e diga qual é o menor. OK
//Se 5 -Peça a quantidade de termos da sequência de Fibonacci e imprima até esse termo.

const escolha = Number(prompt(" Digite 1,2,3, ou 4"))
// const escolha1 = Number(prompt(" Peça uma temperatura em graus Celsius e converta para Fahrenheit usando a fórmula: F = (9 * C + 160) / 5. "))
// const escolha2 = Number(prompt(" Peça dois números e diga qual é o maior. "))
// const escolha3 = Number(prompt(" Peça o peso de 5 pessoas e calcule a média dos pesos. "))
// const escolha4 = Number(prompt(" Peça três números e diga qual é o menor. "))
// vc só vai pedir pro usuário somente uma vez, esses outros prompts ai nao serve pra nada, saco.??vc só precisa de um pra ver a opção que o cliente quer, tendeu? ataaaaaaaa
// Conceito: A

if (escolha == 3) {
    // colocar dentro do if todo o cod que preciso do exercicio __ se algo esta incorreto< ele não vai executar nada
    const peso1 = Number(prompt("Digite o peso da primeira pessoa:"));
    const peso2 = Number(prompt("Digite o peso da segunda pessoa:"));
    const peso3 = Number(prompt("Digite o peso da terceira pessoa:"));
    const peso4 = Number(prompt("Digite o peso da quarta pessoa:"));
    const peso5 = Number(prompt("Digite o peso da quinta pessoa:"));

    const MediaPeso = (peso1 + peso2 + peso3 + peso4 + peso5) / 5;

    alert('A media dos pesos é: ' + MediaPeso)

} else if (escolha == 4) {

    let a = Number(prompt("Digite o primeiro número:"));
    let b = Number(prompt("Digite o primeiro número:"));
    let c = Number(prompt("Digite o primeiro número:"));


    let menor = a;

    if (b < menor) {
        menor = b;
    }
    if (c < menor) {
        menor = c
    }

    alert("O menor número é: " + menor);


} else if (escolha == 2) {

    let a = Number(prompt("Digite o primeiro número:"));
    let b = Number(prompt("Digite o primeiro número:"));

    let maior = a;

    if (a > maior) {
        maior = b;
    }
    if (b > maior) {
        maior = a;
    }
    alert("O maior número é: " + maior);

} else if (escolha == 1) {
    const celsius = Number(prompt("Quantos graus faz hoje:"));
    const fahrenheit = (celsius * 9 / 5) + 32

    alert(celsius + "C é" + fahrenheit + "F");

}
