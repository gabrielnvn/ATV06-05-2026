let numUm; 
let quantidadedenumeros = -1;
let soma = 0;
let media = 0;

    // while utilizado para criar um looping enquanto a condição for verdadeira 
    while (numUm != 0) {
        numUm = Number(prompt("insira um número, digite zero caso queira parar a sequência"));
        if (isNaN(numUm)) {
            alert("Insira um número");
            
        } else {
            soma = soma + numUm;
            quantidadedenumeros = quantidadedenumeros + 1; 
            media = soma / quantidadedenumeros;
        }
    } 
    alert(`Você digitou ${quantidadedenumeros} numeros.
Seus resultado da soma foi ${soma}.
A média foi ${media.toFixed(2)}`);
    

    
