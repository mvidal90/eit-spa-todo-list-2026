

// const todoCard = (title, dueDate, body) => `
//     <div class="card__product-container mb-3">
//         <div class="card__product-content">
//             <h3>${title}</h3>
//             <p class="card__product-description">${body}</p>
//             <span>Vencimiento: ${dueDate}</span>
//         </div>
//     </div>
// `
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


const handleSubmit = e => {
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
            if (fieldValue && fieldValue.length > 5) {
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

        const originalTodoList = localStorage.getItem("todoList") || "[]"
        const originalTodoListJSON = JSON.parse(originalTodoList)
        let todoArray;
        
        if (!values.id) { // Decidimos si es un nuevo todo o una edición dependiendo de si el id viene vacío o no
            const id = Math.random().toString().slice(2, 10)
            values.id = id;
            // const todoList = originalTodoListJSON.concat(values)
            const todoList = [...originalTodoListJSON, values] // Spread operator -> Arrays y objetos
            todoList.sort( (a, b) => (new Date(a.dueDate)).getTime() - (new Date(b.dueDate)).getTime() )
            localStorage.setItem("todoList", JSON.stringify(todoList))
            todoArray = todoList;
        } else {
            const newTodosArray = originalTodoListJSON.map( todo => 
                values.id === todo.id ? 
                    values // Nuevo
                    : todo // original
            )
            newTodosArray.sort( (a, b) => (new Date(a.dueDate)).getTime() - (new Date(b.dueDate)).getTime() )
            localStorage.setItem("todoList", JSON.stringify(newTodosArray))
            todoArray = newTodosArray;
        }

        todosContainer.innerHTML = "";
        for (let index = 0; index < todoArray.length; index++) {
            const todo = todoArray[index];
            const renderCard = todoCard(todo.id, todo.title, todo.dueDate, todo.body)
            todosContainer.appendChild(renderCard)
        }
        const form = document.getElementById("todo-form")
        form.reset()
        document.getElementById("id").value = ""
    } else {
        alert("Formulario contiene errores")
    }
}

document.addEventListener("DOMContentLoaded", () => {
    window.initTodos = () => {
        const todosContainer = document.getElementById("todos-container")
        const originalTodoList = localStorage.getItem("todoList") || "[]"
        const originalTodoListJSON = JSON.parse(originalTodoList)

        if (todosContainer) {
            for (let index = 0; index < originalTodoListJSON.length; index++) {
                const todo = originalTodoListJSON[index];
                const renderCard = todoCard(todo.id, todo.title, todo.dueDate, todo.body)
                todosContainer.appendChild(renderCard)
            }
        } else {
            console.warn("initTodos: #todos-container not found")
        }
    }
})

const deleteTodo = id => {
    const todoList = localStorage.getItem("todoList") || "[]"
    const todoListJSON = JSON.parse(todoList)
    const filteredTodoList = todoListJSON.filter( todo => todo.id !== id )
    localStorage.setItem("todoList", JSON.stringify(filteredTodoList))
    const todosContainer = document.getElementById("todos-container")
    todosContainer.innerHTML = "";

    for (let index = 0; index < filteredTodoList.length; index++) {
        const todo = filteredTodoList[index];
        const renderCard = todoCard(todo.id, todo.title, todo.dueDate, todo.body)
        todosContainer.appendChild(renderCard)
    }
}

const editTodo = id => {
    const todoList = localStorage.getItem("todoList") || "[]"
    const todoListJSON = JSON.parse(todoList)
    const editableTodo = todoListJSON.find( todo => todo.id === id ) // {}
    const inputs = document.getElementsByClassName("form__input");

    for (let index = 0; index < inputs.length; index++) {
        const field = inputs[index];
        const fieldName = field.name;
        field.value = editableTodo[fieldName]
    }
}