let numUm = Number(prompt("insira um número")); 
 
if (isNaN(numUm)) {
     alert("Insira um número");
 } else {
    
    for (let i = 1; i < 11; i = i + 1) {
        
        let multiplicação = numUm*i;

        alert(`${numUm} X ${i} = ${multiplicação}`);
        
    }

 }