const botao = document.getElementById("btnAdicionar");

botao.addEventListener("click", function(){

const input = document.getElementById("inputTarefa");
const mensagem = document.getElementById("mensagem");
const lista = document.getElementById("listaTarefas");

const texto = input.value;

if(texto === ""){

mensagem.innerHTML =
'<span class="text-danger">Tarefa vazia!</span>';

return;

}

const li = document.createElement("li");

li.className = "list-group-item";

li.innerText = texto;

lista.appendChild(li);

input.value = "";

mensagem.innerHTML =
'<span class="text-success"> A Tarefa foi adicionada!</span>';

});