// Função para adicionar uma nova tarefa
function addTask(column) {
  const input = document.getElementById(`${column}-input`);
  const taskText = input.value.trim();
  
  if (taskText) {
    const taskDiv = document.createElement('div');
    taskDiv.classList.add('kanban-task');
    taskDiv.textContent = taskText;

    
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Excluir';
    deleteBtn.classList.add('delete-btn');
    deleteBtn.onclick = () => deleteTask(taskDiv);
    taskDiv.appendChild(deleteBtn);

    
    taskDiv.setAttribute('draggable', true);
    taskDiv.addEventListener('dragstart', dragStart);
    taskDiv.addEventListener('dragover', allowDrop);
    taskDiv.addEventListener('drop', drop);

    
    document.getElementById(`${column}-tasks`).appendChild(taskDiv);
    input.value = ''; 
  }
}


function deleteTask(taskDiv) {
  taskDiv.remove();
}


function dragStart(event) {
  event.dataTransfer.setData("text", event.target.id); 
  draggedTask = event.target;
}


function allowDrop(event) {
  event.preventDefault(); 
}


function drop(event) {
  event.preventDefault();
  const targetColumn = event.target.closest(".kanban-column"); 

  if (targetColumn && draggedTask) {
    targetColumn.querySelector('.kanban-tasks').appendChild(draggedTask); 
  }
}


document.querySelectorAll('button').forEach(button => {
  button.addEventListener('click', (event) => {
    const column = event.target.closest('.kanban-column').id;
    addTask(column);
  });
});
