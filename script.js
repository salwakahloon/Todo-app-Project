 let tasks = JSON.parse(localStorage.getItem('tasks')) || []; let currentFilter = 'all';

function saveTasks() { localStorage.setItem('tasks', JSON.stringify(tasks)); }

function renderTasks() { const list = document.getElementById('taskList'); list.innerHTML = '';

tasks .filter(task => { if (currentFilter === 'active') return !task.completed; if (currentFilter === 'completed') return task.completed; return true; }) .forEach((task, index) => { const li = document.createElement('li');

const span = document.createElement('span');
  span.textContent = task.text;
  span.className = 'task-text';
  if (task.completed) li.classList.add('completed');

  span.onclick = () => toggleComplete(index);

  const actions = document.createElement('div');
  actions.className = 'actions';

  const editBtn = document.createElement('button');
  editBtn.textContent = 'Edit';
  editBtn.className = 'edit';
  editBtn.onclick = () => editTask(index);

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'X';
  deleteBtn.onclick = () => deleteTask(index);

  actions.appendChild(editBtn);
  actions.appendChild(deleteBtn);

  li.appendChild(span);
  li.appendChild(actions);

  list.appendChild(li);
});

}

function addTask() { const input = document.getElementById('taskInput'); const text = input.value.trim(); if (!text) return;

tasks.push({ text, completed: false }); input.value = ''; saveTasks(); renderTasks(); }

function deleteTask(index) { tasks.splice(index, 1); saveTasks(); renderTasks(); }

function toggleComplete(index) { tasks[index].completed = !tasks[index].completed; saveTasks(); renderTasks(); }

function editTask(index) { const newText = prompt('Edit your task:', tasks[index].text); if (newText !== null && newText.trim() !== '') { tasks[index].text = newText.trim(); saveTasks(); renderTasks(); } }

function filterTasks(type) { currentFilter = type; renderTasks(); }

function toggleDarkMode() { document.body.classList.toggle('dark'); }

// Initial render renderTasks();