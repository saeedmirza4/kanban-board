

const btnNewTask = document.getElementById('open-modal-btn');
const btnCancelModal = document.getElementById('cancel-btn');
const btnSaveModal = document.getElementById('save-btn');
const taskInput = document.getElementById('task-title');
const taskDesInput = document.getElementById('task-desc');
const taskPriorityInput = document.getElementById('task-priority');
const dateInput = document.getElementById('task-due');
const taskCol = document.getElementById('task-column');
let editingTask = null;

const openModal = function () {
    document.querySelector('.modal-overlay').classList.remove('hidden');
    document.querySelector('.modal').classList.remove('hidden');
}

const closeModal = function () {
    document.querySelector('.modal-overlay').classList.add('hidden');
    document.querySelector('.modal').classList.add('hidden');
}



btnNewTask.addEventListener('click', function () {
    openModal();
});
btnCancelModal.addEventListener('click', function () {
    editingTask = null;
    resetForm();
    closeModal();
});


btnSaveModal.addEventListener('click', function () {
    const taskTitle = taskInput.value.trim();
    const taskDescription = taskDesInput.value.trim();
    const selectedPriority = taskPriorityInput.value;
    const dueDate = dateInput.value;
    const taskColumn = taskCol.value;
if (editingTask) {
        updateTaskItem(editingTask, taskTitle, taskDescription, selectedPriority, dueDate, taskColumn);
        editingTask = null;
    } else {
    if (taskTitle !== '' && taskDescription !== ''  && dueDate !== '' ) {
        alert('Task saved successfully!');

        createTaskItem(taskTitle, taskDescription, selectedPriority, dueDate, taskColumn);
    
        resetForm();

        closeModal();
    }
    resetForm();
    }
});


function createTaskItem(title, description, priority, dueDate, column) {
     const taskContainer = document.getElementById(`cards-${column}`);
     const newTaskItem = document.createElement('div');
        
        newTaskItem.classList.add('card');
        newTaskItem.innerHTML = `<h3>${title}</h3><p>${description}</p><div class="card-footer">
        <span>${priority}</span>
        <span>${dueDate}</span>
        <div class="card-actions">
        <button class="edit-btn">Edit</button>
        <button class="delete-btn">Delete</button>
        </div>
        </div>`;
        taskContainer.appendChild(newTaskItem);
        const editButton = newTaskItem.querySelector('.edit-btn');
        const deleteButton = newTaskItem.querySelector('.delete-btn');

        editButton.addEventListener('click', function () {
            editTaskItem(newTaskItem);
        });
        deleteButton.addEventListener('click', function () {
            deleteTaskItem(newTaskItem);
        });
       
}


function updateTaskItem(taskItem, title, description, priority, dueDate, column) {

    taskItem.querySelector('h3').textContent = title;
    taskItem.querySelector('p').textContent = description;

    const spans = taskItem.querySelectorAll('.card-footer span');

    spans[0].textContent = priority;
    spans[1].textContent = dueDate;
    const taskContainer = document.getElementById(`cards-${column}`);
    taskContainer.appendChild(taskItem);

    resetForm();

    closeModal();
   

}

function editTaskItem(taskItem) {
    editingTask = taskItem;
    openModal();

    taskInput.value = taskItem.querySelector('h3').textContent;
    taskDesInput.value = taskItem.querySelector('p').textContent;
    const spans = taskItem.querySelectorAll('.card-footer span');

    taskPriorityInput.value = spans[0].textContent;
    dateInput.value = spans[1].textContent;
    taskCol.value = taskItem.parentElement.id.replace('cards-', '');
}

function deleteTaskItem(taskItem) {
    taskItem.remove();
   
}

function resetForm() {
    taskInput.value = '';
    taskDesInput.value = '';
    taskPriorityInput.value = 'medium';
    dateInput.value = '';
    taskCol.value = 'todo';
   
}

