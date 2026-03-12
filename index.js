const botao = document.getElementById("btnMostrar");

botao.addEventListener("click", function(){

const nome = document.getElementById("idNome").value;

document.getElementById("mensagem").innerText =
"Boas vindas " + nome + ", aproveite nossos recursos!";

});