let sal= Number (prompt("Digite seu salário bruto: "));
let parcela= (prompt("Digite o valor da parcela"));
porcent=sal*0.30
if (parcela>porcent){
    alert("Empréstimo negado")
}
else{
    alert("Empréstimo concedido")
}