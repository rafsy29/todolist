interface Todo {
  id: string;
  text: string;
  done: boolean;
  note: string;
}

const form = document.getElementById("todo-form") as HTMLFormElement;
const input = document.getElementById("todo-input") as HTMLInputElement;
const list = document.getElementById("todo-list") as HTMLUListElement;

const popup = document.getElementById("note-popup") as HTMLDivElement;
const noteArea = document.getElementById("note-area") as HTMLTextAreaElement;
const saveNoteBtn = document.getElementById("save-note") as HTMLButtonElement;
const closeNoteBtn = document.getElementById("close-note") as HTMLButtonElement;

let todos: Todo[] = [];
let currentNoteId: string | null = null;

function generateId() {
  return Math.random().toString(36).substring(2, 9);
}

function openNotePopup(todo: Todo) {
  popup.style.display = "flex";
  noteArea.value = todo.note;
  currentNoteId = todo.id;
}

function closePopup() {
  popup.style.display = "none";
}

function render() {
  list.innerHTML = "";

  todos.forEach(todo => {
    const li = document.createElement("li");
    li.className = "todo-item";

    const span = document.createElement("span");
    span.textContent = todo.text;
    if (todo.done) span.classList.add("done");

    span.onclick = () => {
      todo.done = !todo.done;
      render();
    };

    const noteBtn = document.createElement("button");
    noteBtn.textContent = "Catatan";
    noteBtn.className = "note-btn";
    noteBtn.onclick = () => openNotePopup(todo);

    const del = document.createElement("button");
    del.textContent = "Hapus";
    del.className = "delete-btn";
    del.onclick = () => {
      todos = todos.filter(t => t.id !== todo.id);
      render();
    };

    li.appendChild(span);
    li.appendChild(noteBtn);
    li.appendChild(del);
    list.appendChild(li);
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  todos.push({
    id: generateId(),
    text,
    done: false,
    note: ""
  });

  input.value = "";
  render();
});

// Simpan Catatan
saveNoteBtn.onclick = () => {
  if (!currentNoteId) return;
  const todo = todos.find(t => t.id === currentNoteId);
  if (todo) {
    todo.note = noteArea.value;
  }
  closePopup();
};

// Tutup Popup
closeNoteBtn.onclick = closePopup;
