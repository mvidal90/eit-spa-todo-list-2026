
const mainElement = document.querySelector("main")

const onLoadTemplate = template => {
    if (template !== "home") {
        location.hash = template
    } else {
        location.hash = ""
    }
    const xhr = new XMLHttpRequest
    xhr.open("GET", `../templates/${template}.html`)
    xhr.addEventListener("load", () => {
        mainElement.innerHTML = xhr.response
        if (template === 'todos' && typeof window.initTodos === 'function') {
            window.initTodos()
        }
    })
    xhr.send()
}

const contentLoad = () => {
    const initialHash = "home";
    const locationHash = location.hash.slice(1)
    onLoadTemplate(locationHash || initialHash)
}

document.addEventListener("DOMContentLoaded", contentLoad)

window.addEventListener("popstate", contentLoad)

const handleGoBack = () => history.back()

const handleForward = () => history.forward()
