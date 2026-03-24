let increaseBtn = document.getElementById("increase")
let decreaseBtn = document.getElementById("decrease")
let resetBtn = document.getElementById("reset")
let countDisplay = document.getElementById("count")

let count = 0


increaseBtn.addEventListener("click", () =>{
    count = count + 1
    countDisplay.textContent = count
})

decreaseBtn.addEventListener("click", () =>{
    count = count - 1
    countDisplay.textContent = count
})

resetBtn.addEventListener("click", () =>{
    count = 0
    countDisplay.textContent = count
})



