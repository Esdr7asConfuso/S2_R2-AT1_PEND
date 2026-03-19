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

        return;
    }

    // Cria um novo elemento (na lista)
    const li = document.createElement("li");

    // Adiciona uma classe 
    li.className = "list-group-item";

    // ===== NOVO: checkbox =====
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "form-check-input me-2";

    // Texto da tarefa
    const span = document.createElement("span");
    span.innerText = texto;

    // Evento de mudança (marcar/desmarcar)
    checkbox.addEventListener("change", function(){

        if(checkbox.checked){
            span.style.textDecoration = "line-through";
            span.style.color = "gray";
        } else {
            span.style.textDecoration = "none";
            span.style.color = "white";
        }

    });

    // Adiciona checkbox e texto no <li>
    li.appendChild(checkbox);
    li.appendChild(span);

    // Adiciona o elemento dentro da lista
    lista.appendChild(li);

    // Limpa o campo de input após adicionar
    input.value = "";

    // Mostra mensagem de sucesso
    mensagem.innerHTML =
    '<span class="text-success"> A Tarefa foi adicionada!</span>';

});