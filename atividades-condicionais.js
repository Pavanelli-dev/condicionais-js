// 1
let num = 10;
if (num > 0) {
    console.log("Positivo");
} else {
    console.log("Negativo");
} 

//---------------------------------------
// 2
let idade = 17;
if (idade >= 18) {
    console.log("Maior de idade");
} else{
    console.log("Menor de idade");
}


//---------------------------------------
// 3
let numII = 17;
if (numII % 2 == 1) {
    console.log("Ímpar");
} else{
    console.log("Par");
}


//---------------------------------------
// 4
let nota = 8;
if (nota >= 6) {
    console.log("Aprovado")
} else{
    console.log("Reprovado")
}


//---------------------------------------
// 5
idade = 19;
if (idade >= 16) {
    console.log("Pode votar");
} else{
    console.log("Não pode votar");
}


//---------------------------------------
// 6
let senha = "1235";
if (senha === "1234") {
    console.log("Acesso permitido");
} else{
    console.log("Acesso negado");
}


//---------------------------------------
// 7
let temperatura = -30;
if (temperatura >= 25) {
    console.log("Está quente");
} else{
    console.log("Está frio");
}


//---------------------------------------
// 8
let alturamin = 1.39;
if (alturamin >= 1.40) {
    console.log("Pode entrar")
} else{
    console.log("Não pode entrar")
}


//---------------------------------------
// 9
num = 0;
if (num > 0) {
    console.log("Positivo");
} else if (num < 0){
    console.log("Negativo");
} else{
    console.log("Zero");
}


//---------------------------------------
// 10
nota = 7;
if (nota >= 9) {
    console.log("Excelente");
} else if (nota == 7 || nota == 8){
    console.log("Bom");
} else if (nota == 6){
    console.log("Regular");
} else{
    console.log("Reprovado");
}


//---------------------------------------
// 11
idade = 20 ;
let temCNH = false;
if (idade >=18 && temCNH) {
    console.log("Pode dirigir");
} else{
    console.log("Não pode dirigir");
}



//---------------------------------------
// 12
compra = 120;
if (compra > 100) {
    console.log("Ganhou um desconto");
} else{
    console.log("Não há descontos");
}


//---------------------------------------
// 13
let usuario = "admin";
senha = "123";

if (usuario == "admin" && senha === "123") {
    console.log("Login realizado");
} else{
    console.log("Erro de login");
}


//---------------------------------------
// 14
idade = 21;
if (idade > 16) {
    console.log("Pode assistir");
} else{
    console.log("Não pode assistir");
}



//---------------------------------------
// 15
let cor = "amarelo";
if (cor == "verde") {
    console.log("Pode passar");
} else if (cor == "amarelo"){
    console.log("Atenção");
} else if (cor == "vermelho"){
    console.log("Pare");
} else {
    console.log("Semáforo quebrado");
}



//extra

let nota1  = 8
let nota2 = 10
let nota3 = 3

let faltas = 20


let soma = nota1 + nota2 + nota3
let media =  soma / 3

if (media<=5){
    console.log("Reprovado")
}
else if (media >= 5.1 || media<= 6.9){
    console.log("Você ficou de recuperação")


}

else if (media >= 9 && faltas<=5){
    console.log("Aprovado com excelência")}


else if (media >= 7 ){
    console.log("Aprovado")
}
else if (media >= 7 && faltas>= 10){
    console.log("reprovado")}

