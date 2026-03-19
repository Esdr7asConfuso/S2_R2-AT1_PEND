// Pega o botão pelo ID
const botao = document.getElementById("btnAdicionar");

// Adiciona um evento de clique no botão
botao.addEventListener("click", function(){

    // Pega o campo de input onde o usuário digita a tarefa
    const input = document.getElementById("inputTarefa");

    // Pega o elemento onde será exibida a mensagem
    const mensagem = document.getElementById("mensagem");

    // Pega a lista onde as tarefas serão adicionadas
    const lista = document.getElementById("listaTarefas");

    // Armazena o valor digitado no input
    const texto = input.value;

    // Verifica se o usuário não digitou nada
    if(texto === ""){

        // Mensagem de erro
        mensagem.innerHTML =
        '<span class="text-danger">Tarefa vazia!</span>';

        // Interrompe a execução do código
        return;
    }

    // Cria um novo elemento (na lista)
    const li = document.createElement("li");

    // Adiciona uma classe 
    li.className = "list-group-item";

    // Coloca o texto digitado
    li.innerText = texto;

    // Botão para remover
    const btnRemover = document.createElement("button");
    btnRemover.innerText = "Remover";
    btnRemover.className = "btn btn-danger btn-sm ms-2"

    // Remoção da tarefa
    btnRemover.addEventListener("click", function(){
        li.remove();
    });

    // Adiciona o botão dentro do <li>
    li.appendChild(btnRemover);
    // ===== FIM =====

    // Adiciona o elemento dentro da lista
    lista.appendChild(li);

    // Limpa o campo de input após adicionar
    input.value = "";

    // Mostra mensagem de sucesso
    mensagem.innerHTML =
    '<span class="text-success"> A Tarefa foi adicionada!</span>';

});