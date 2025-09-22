const subjectInput = document.getElementById('subject');
const taskInput = document.getElementById('task');
const dueDateInput = document.getElementById('dueDate');
const addTaskBtn = document.getElementById('addTask');
const taskList = document.getElementById('taskList');

// Load tasks from LocalStorage on page load
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
renderTasks();

// Add task
addTaskBtn.addEventListener('click', () => {
    const subject = subjectInput.value.trim();
    const task = taskInput.value.trim();
    const dueDate = dueDateInput.value;

    if (!subject || !task || !dueDate) {
        alert('Please fill in all fields.');
        return;
    }

    const newTask = {
        id: Date.now(),
        subject,
        task,
        dueDate,
        completed: false
    };

    tasks.push(newTask);
    localStorage.setItem('tasks', JSON.stringify(tasks));
    renderTasks();

    // Clear inputs
    subjectInput.value = '';
    taskInput.value = '';
    dueDateInput.value = '';
});

// Render tasks
function renderTasks() {
    taskList.innerHTML = '';
    tasks.forEach(t => {
        const li = document.createElement('li');

        const taskInfo = document.createElement('span');
        taskInfo.innerHTML = `<strong>${t.subject}</strong>: ${t.task} (Due: ${t.dueDate})`;
        if (t.completed) taskInfo.classList.add('complete');
        li.appendChild(taskInfo);

        // Complete button
        const completeBtn = document.createElement('button');
        completeBtn.textContent = t.completed ? 'Undo' : 'Done';
        completeBtn.addEventListener('click', () => toggleComplete(t.id));
        li.appendChild(completeBtn);

        // Delete button
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.classList.add('delete-btn');
        deleteBtn.addEventListener('click', () => deleteTask(t.id));
        li.appendChild(deleteBtn);

        taskList.appendChild(li);
    });
}

// Toggle complete
function toggleComplete(id) {
    tasks = tasks.map(t => t.id === id ? {...t, completed: !t.completed} : t);
    localStorage.setItem('tasks', JSON.stringify(tasks));
    renderTasks();
}

// Delete task
function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    localStorage.setItem('tasks', JSON.stringify(tasks));
    renderTasks();
}
