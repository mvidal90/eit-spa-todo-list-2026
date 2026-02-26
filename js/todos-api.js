

const todoCard = (id, title, dueDate, body) => {
    const card = document.createElement("div")

    card.innerHTML = `
        <div id="${id}" class="card__product-container mb-3">
            <div class="card__product-content">
                <h3>${title}</h3>
                <p class="card__product-description">${body}</p>
                <span>Vencimiento: ${dueDate}</span>
                <div class="card__product-content-button">
                    <button class="btn btn__primary-solid" onclick="editTodo('${id}')"><i class="fa-solid fa-pen mr-3"></i>Editar</button>
                    <button class="btn btn__primary-solid" onclick="deleteTodo('${id}')"><i class="fa-regular fa-trash-can mr-3"></i>Eliminar</button>
                </div>
            </div>
        </div>
    `
    return card
}

document.addEventListener("DOMContentLoaded", () => {
    window.initTodos = async () => {
        const todosContainer = document.getElementById("todos-container")
        const response = await fetch("https://698e6503aded595c2531c0eb.mockapi.io/api/todos")
        const todoList = await response.json()
        if (todosContainer) {
            for (let index = 0; index < todoList.length; index++) {
                const todo = todoList[index];
                const renderCard = todoCard(todo.id, todo.title, todo.dueDate, todo.body)
                todosContainer.appendChild(renderCard)
            }
        } else {
            console.warn("initTodos: #todos-container not found")
        }
    }
})

const searchTodo = async (e) => {
    e.preventDefault()
    const searchInput = document.getElementById("search")
    const valueString = searchInput.value

    const response = await fetch(`https://698e6503aded595c2531c0eb.mockapi.io/api/todos?title=${valueString}`)
    const todoList = await response.json()
    const todosContainer = document.getElementById("todos-container")
    todosContainer.innerHTML = ""

    if (todosContainer) {
        for (let index = 0; index < todoList.length; index++) {
            const todo = todoList[index];
            const renderCard = todoCard(todo.id, todo.title, todo.dueDate, todo.body)
            todosContainer.appendChild(renderCard)
        }
    } else {
        console.warn("initTodos: #todos-container not found")
    }
}

const editTodo = async id => {
    const response = await fetch(`https://698e6503aded595c2531c0eb.mockapi.io/api/todos/${id}`)
    const editableTodo = await response.json()
    
    const inputs = document.getElementsByClassName("form__input");

    for (let index = 0; index < inputs.length; index++) {
        const field = inputs[index];
        const fieldName = field.name;
        field.value = fieldName === "dueDate" ? editableTodo[fieldName].split("T")[0] : editableTodo[fieldName]
    }
}