function createTaskElement(text, onDelete) {
  const li = document.createElement("li");
  li.className = "task-item";

  const span = document.createElement("span");
  span.className = "task-text";
  span.textContent = text;

  const btn = document.createElement("button");
  btn.className = "delete-btn";
  btn.setAttribute("aria-label", "Delete task");
  btn.textContent = "✕";
  btn.addEventListener("click", onDelete);

  li.appendChild(span);
  li.appendChild(btn);
  return li;
}

function validateTask(text) {
  return text.trim().length > 0;
}

function sanitizeText(text) {
  return text.trim();
}

function addTask(taskList, text) {
  const tasks = Array.from(taskList.querySelectorAll(".task-text")).map(
    (el) => el.textContent
  );
  const sanitized = sanitizeText(text);
  if (!validateTask(sanitized)) return false;

  const li = createTaskElement(sanitized, () => {
    taskList.removeChild(li);
  });
  taskList.appendChild(li);
  return true;
}

function init() {
  const input = document.getElementById("task-input");
  const addBtn = document.getElementById("add-btn");
  const taskList = document.getElementById("task-list");
  const errorMsg = document.getElementById("error-msg");

  function handleAdd() {
    const success = addTask(taskList, input.value);
    if (success) {
      input.value = "";
      errorMsg.classList.add("hidden");
      input.focus();
    } else {
      errorMsg.classList.remove("hidden");
      input.focus();
    }
  }

  addBtn.addEventListener("click", handleAdd);
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") handleAdd();
  });
  input.addEventListener("input", () => {
    if (input.value.trim().length > 0) {
      errorMsg.classList.add("hidden");
    }
  });
}

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", init);
}

module.exports = { validateTask, sanitizeText, addTask, createTaskElement };
