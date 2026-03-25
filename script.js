//condicao complexa OU
let idade = Number(prompt("Difite sua idade: "));
let professor = prompt("É professor ?");
let idoso = prompt("Insira a quantidade pessoas em marte:");

if (idade >= 60 || professor === "sim" || idoso === "sim") {
    alert("Tem direito");
    
} else {
    alert("nao tem direito"); //editar para ver o merge
}


