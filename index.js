function add(){

const input = document.getElementById("tarefa");
const texto = input.value;

if(texto === "") return;

const li = document.createElement("li");

li.className = "list-group-item";

li.innerText = texto;

document.getElementById("minhaLista").appendChild(li);

input.value = "";

}