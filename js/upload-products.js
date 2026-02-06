
const regexPatternsContact = {
    name: /^[a-zA-Z0-9ñÑáéíóúÁÉÍÓÚ\s\-\.]{3,50}$/,
    brand: /^[a-zA-Z0-9ñÑáéíóúÁÉÍÓÚ\s&]{2,30}$/,
    category: /^[\s\S]{3,20}$/,
    shortDescription: /^[\s\S]{10,150}$/,
    largeDescription: /^[\s\S]{20,2000}$/
};

const maxValues = {
    price: undefined,
    stock: 9999,
    ageFrom: 99,
    ageTo: 99,
};

const validationsTextErrors = {
    name: "El nombre no tiene un formato válido.",
    price: "El precio debe ser mayor a cero.",
    stock: "El stock debe ser mayor a cero y menor a 9999.",
    brand: "La marca no tiene un formato válido.",
    category: "La categoria no tiene un formato válido.",
    shortDescription: "La descripción corta debe tener entre 10 y 150.",
    shortDescription: "La descripción larga debe tener entre 20 y 200.",
    ageFrom: "La edad desde debe ser mayor a 0 y menor de 99.",
    ageTo: "La edad hasta debe ser mayor a 0 y menor de 99.",
}

const validateNumbers = (name, value) => {
    const isPositive = value > 0;
    const maxValue = maxValues[name];
    const hasMaxValue = !!maxValue;
    
    if (!hasMaxValue) return isPositive
    return isPositive && value <= maxValue
}

const handleUploadSubmit = e => {
    e.preventDefault()

    const inputs = document.getElementsByClassName("form__input");
    const values = {};
    let isValid = true;
    
    for (let i = 0; i < inputs.length; i++) {
        const field = inputs[i];
        const fieldName = field.name;
        const fieldType = field.type;
        const fieldValue = fieldType === "checkbox" ? field.checked : field.value;
        const helperText = document.getElementById(`${fieldName}-error-text`)

        if (
            (fieldType === "text" && regexPatternsContact[fieldName].test(fieldValue)) ||
            (fieldType === "number" && validateNumbers(fieldName, fieldValue)) || 
            fieldType === "checkbox" || fieldType === "file"
        ) {
            values[fieldName] = fieldValue;
            field.className = field.className.replace(" input-error", "")
            if (helperText) {
                helperText.innerText = "";
            }
        } else {
            if (helperText) {
                helperText.innerText = validationsTextErrors[fieldName]
            }
            field.className = field.className.concat(" input-error")
            isValid = false
        }
    }

    if (isValid) {
        console.log(values)
        alert("Producto guardado correctamente")
    } else {
        alert("Formulario contiene errores")
    }
}