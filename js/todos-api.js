
const MOCKAPI_URL = "https://698e6503aded595c2531c0eb.mockapi.io/api/todos"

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

const handleSubmit = async e => {
    e.preventDefault()
    const todosContainer = document.querySelector("#todos-container")

    const inputs = document.getElementsByClassName("form__input");
    const values = {};
    let isValid = true;
    
    for (let i = 0; i < inputs.length; i++) {
        const field = inputs[i];
        const fieldName = field.name;
        const fieldValue = field.value;
        const helperText = document.getElementById(`${fieldName}-error-text`)

        if (fieldName !== "id") {
            if (fieldValue && fieldValue.length >= 5) {
                values[fieldName] = fieldValue;
                helperText.innerText = "";
                field.className = field.className.replace(" input-error", "")
            } else {
                helperText.innerText = "El campo debe tener al menos 5 caracteres."
                field.className = field.className.concat(" input-error")
                isValid = false
            }
        } else {
            values[fieldName] = fieldValue;
        }
    }

    if (isValid) {

        
        if (!values.id) { // Decidimos si es un nuevo todo o una edición dependiendo de si el id viene vacío o no
            await fetch(MOCKAPI_URL, {
                method: "POST",
                body: JSON.stringify(values)
            })
        } else {
            await fetch(`${MOCKAPI_URL}/${values.id}`, {
                method: "PUT",
                body: JSON.stringify(values)
            })
        }
        
        // await fetch(`${MOCKAPI_URL}/${values.id || ""}`, {
        //     method: !values.id ? "POST : "PUT",
        //     body: JSON.stringify(values)
        // })

        const responseTotalList = await fetch(MOCKAPI_URL)
        const todoList = await responseTotalList.json()
        renderTodoList(todoList)

        const form = document.getElementById("todo-form")
        form.reset()
        document.getElementById("id").value = ""
    } else {
        alert("Formulario contiene errores")
    }
}

document.addEventListener("DOMContentLoaded", () => {
    window.initTodos = async () => {
        const response = await fetch(MOCKAPI_URL)
        const todoList = await response.json()
        renderTodoList(todoList)
    }
})

const searchTodo = async (e) => {
    e.preventDefault()
    const searchInput = document.getElementById("search")
    const valueString = searchInput.value

    const response = await fetch(`${MOCKAPI_URL}?title=${valueString}`)
    const todoList = await response.json()
    renderTodoList(todoList)
}

const editTodo = async id => {
    const response = await fetch(`${MOCKAPI_URL}/${id}`)
    const editableTodo = await response.json()
    
    const inputs = document.getElementsByClassName("form__input");

    for (let index = 0; index < inputs.length; index++) {
        const field = inputs[index];
        const fieldName = field.name;
        field.value = fieldName === "dueDate" ? editableTodo[fieldName].split("T")[0] : editableTodo[fieldName]
    }
}

const renderTodoList = todoList => {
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
