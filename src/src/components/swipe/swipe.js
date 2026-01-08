/* const container = document.querySelector(".swipelist")

// ret scss til og husk rettelse for chrome browser

// pointerdown
// pointermove
// pointerup

let initialX
let currentX
let movedX

let icon = document.createElement("span")
icon.textContent = "Save"
icon.style.position = "absolute"
icon.style.top = "20px"

container.addEventListener("pointerdown", startTouch)
container.addEventListener("pointermove", moveTouch)
container.addEventListener("pointerup", endTouch)

function startTouch(event) {
    initialX = event.clientX
    // console.log(initialX)
    event.target.closest(".swipelist__content").classList.remove("animate")
}

function movedTouch(event) {
    currentX = event.clientX
    movedX = currentX - initialX 
    // tjek om den allerede er en favorit
    event.target.closest(".swipelist__item").style.backgroundColor = "green"
    if (movedX < 0) {
        event.target.closest(".swipelist__content").style.left = movedX + "px"
    }
    if(movedX >100) {
        event.target.closest(".swipelist__item").append(icon)
    }
    // console.log(event.target.closest(".swipelist__item"))
   
}

function endTouch(event) {
    initialX = undefined
    if (movedX < -100) {
        //vise et element...
        // gemmelogik eller slettelogik 
        event.target.closest(".swipelist__item").removeChild(icon)
        event.target.closest(".swipelist__content").classList.add("animate")

         event.target.closest(".swipelist__content").style.left = "0px"
    }


} */