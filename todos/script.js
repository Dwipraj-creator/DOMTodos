const todoInput = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");

let todos = [];

//add todo 
addBtn.addEventListener("click", () => {

    const todoText = todoInput.value.trim();
    if (todoText === "") {
        alert("Please enter a todo");
        return;
    }
    const todo = {
        id: Date.now(),
        text: todoText
    };
    todos.push(todo);
    const li = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = todo.text;

    //delete
    const deleteBtn = document.createElement("button");

    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click", () => {
        li.remove();
        todos = todos.filter(t => t.id !== todo.id);

    });
// edit 
    const editBtn = document.createElement("button");

    editBtn.textContent = "Edit";

    editBtn.addEventListener("click", () => {
        todoInput.value = span.textContent;
        todos = todos.filter(t => t.id !== todo.id);
        li.remove();
    });
    
    li.append(span, editBtn, deleteBtn);
    todoList.append(li);
    todoInput.value = "";
});