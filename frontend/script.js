/* ─────────────────────────────────────────────
   script.js — To-Do List Frontend Logic
───────────────────────────────────────────── */

const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');
const countCompleted = document.getElementById('count-completed');
const countUncompleted = document.getElementById('count-uncompleted');

// ── Fetch helpers ──────────────────────────────

async function fetchTasks() {
  const res = await fetch('/tasks');
  return res.json();
}

async function createTask(text) {
  const res = await fetch('/tasks', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text }),
  });
  return res.json();
}

async function updateTaskText(id, text) {
  const res = await fetch(`/tasks/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text }),
  });
  return res.json();
}

async function toggleTask(id) {
  const res = await fetch(`/tasks/${id}/toggle`, { method: 'PATCH' });
  return res.json();
}

async function deleteTask(id) {
  await fetch(`/tasks/${id}`, { method: 'DELETE' });
}

// ── Render ─────────────────────────────────────

function renderTasks(tasks) {
  taskList.innerHTML = '';

  tasks.forEach((task) => {
    const li = document.createElement('li');
    li.className = 'task-item' + (task.completed ? ' completed' : '');
    li.dataset.id = task.id;

    // Checkbox
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'task-checkbox';
    checkbox.checked = task.completed;
    checkbox.setAttribute('aria-label', `Mark "${task.text}" as completed`);
    checkbox.addEventListener('change', () => handleToggle(task.id));

    // Task text span
    const textSpan = document.createElement('span');
    textSpan.className = 'task-text';
    textSpan.textContent = task.text;

    // Action buttons
    const actions = document.createElement('div');
    actions.className = 'task-actions';

    const editBtn = document.createElement('button');
    editBtn.className = 'btn-action';
    editBtn.textContent = 'Edit';
    editBtn.setAttribute('aria-label', `Edit task: ${task.text}`);
    editBtn.addEventListener('click', () => handleEdit(task.id, li, textSpan));

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'btn-action';
    deleteBtn.textContent = 'Delete';
    deleteBtn.setAttribute('aria-label', `Delete task: ${task.text}`);
    deleteBtn.addEventListener('click', () => handleDelete(task.id));

    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(checkbox);
    li.appendChild(textSpan);
    li.appendChild(actions);
    taskList.appendChild(li);
  });

  updateCounter(tasks);
}

// ── Counter ────────────────────────────────────

function updateCounter(tasks) {
  const completed = tasks.filter((t) => t.completed).length;
  const uncompleted = tasks.length - completed;
  countCompleted.textContent = completed;
  countUncompleted.textContent = uncompleted;
}

// ── Handlers ───────────────────────────────────

async function handleAdd() {
  const text = taskInput.value.trim();
  if (!text) {
    taskInput.focus();
    taskInput.style.borderColor = '#c0392b';
    setTimeout(() => (taskInput.style.borderColor = ''), 1000);
    return;
  }
  taskInput.value = '';
  await createTask(text);
  const tasks = await fetchTasks();
  renderTasks(tasks);
}

async function handleToggle(id) {
  await toggleTask(id);
  const tasks = await fetchTasks();
  renderTasks(tasks);
}

async function handleDelete(id) {
  await deleteTask(id);
  const tasks = await fetchTasks();
  renderTasks(tasks);
}

function handleEdit(id, li, textSpan) {
  // Prevent double edit
  if (li.querySelector('.task-edit-input')) return;

  const currentText = textSpan.textContent;

  // Replace text span with input
  const input = document.createElement('input');
  input.type = 'text';
  input.className = 'task-edit-input';
  input.value = currentText;
  li.replaceChild(input, textSpan);
  input.focus();
  input.select();

  // Save on Enter or blur
  async function saveEdit() {
    const newText = input.value.trim();
    if (newText && newText !== currentText) {
      await updateTaskText(id, newText);
    }
    const tasks = await fetchTasks();
    renderTasks(tasks);
  }

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      input.removeEventListener('blur', saveEdit);
      saveEdit();
    }
    if (e.key === 'Escape') {
      li.replaceChild(textSpan, input);
    }
  });

  input.addEventListener('blur', saveEdit);
}

// ── Event Listeners ────────────────────────────

addBtn.addEventListener('click', handleAdd);

taskInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') handleAdd();
});

// ── Init ───────────────────────────────────────

(async () => {
  const tasks = await fetchTasks();
  renderTasks(tasks);
})();
