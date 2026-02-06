

// const todoCard = (title, dueDate, body) => `
//     <div class="card__product-container mb-3">
//         <div class="card__product-content">
//             <h3>${title}</h3>
//             <p class="card__product-description">${body}</p>
//             <span>Vencimiento: ${dueDate}</span>
//         </div>
//     </div>
// `
const todoCard = (title, dueDate, body) => {
    const card = document.createElement("div")

    card.innerHTML = `
        <div class="card__product-container mb-3">
            <div class="card__product-content">
                <h3>${title}</h3>
                <p class="card__product-description">${body}</p>
                <span>Vencimiento: ${dueDate}</span>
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

        if (fieldValue && fieldValue.length > 5) {
            values[fieldName] = fieldValue;
            helperText.innerText = "";
            field.className = field.className.replace(" input-error", "")
        } else {
            helperText.innerText = validationsTextErrors[fieldName]
            field.className = field.className.concat(" input-error")
            isValid = false
        }
    }

    if (isValid) {
        const rederCard = todoCard(values.title, values.dueDate, values.body)
        todosContainer.appendChild(rederCard)
    } else {
        alert("Formulario contiene errores")
    }
}