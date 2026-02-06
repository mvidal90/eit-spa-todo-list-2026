
const handleMenu = () => {
    const asideElement = document.getElementById("menu")
    const className = asideElement.className
    
    if (className.includes("show")) {
        asideElement.className = className.replace(" show", "")
    } else {
        asideElement.className = className.concat(" show")
    } 
}