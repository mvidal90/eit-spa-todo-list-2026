
const regexPatternsContact = {
    fullName: /^[a-zA-ZáéíóúñÁÉÍÓÚÑ'\-\s]{2,100}$/,
    email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    subject: /^[\w\s.,!¡¿?\""'\-]{3,150}$/,
    body: /^[\s\S]{10,2000}$/
};

const validationsTextErrors = {
    fullName: "El nombre completo no tiene un formato válido.",
    email: "El email no tiene un formato válido.",
    subject: "El subject completo no tiene un formato válido.",
    body: "El mensaje debe tener entre 10 y 2000 carcteres.",
}

const handleContactSubmit = e => {
    e.preventDefault()

    const inputs = document.getElementsByClassName("form__input");
    const values = {};
    let isValid = true;
    
    for (let i = 0; i < inputs.length; i++) {
        const field = inputs[i];
        const fieldName = field.name;
        const fieldValue = field.value;
        const helperText = document.getElementById(`${fieldName}-error-text`)

        if (regexPatternsContact[fieldName].test(fieldValue)) {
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
        alert("Mensaje enviado correctamente")
    } else {
        alert("Formulario contiene errores")
    }
}