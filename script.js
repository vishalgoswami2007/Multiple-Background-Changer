const Red = document.getElementById("Red")
const Green = document.getElementById("Green")
const Grey= document.getElementById("Grey")
const Yellow = document.getElementById("Yellow")
const Pink= document.getElementById("Pink")
const Black = document.getElementById("Black")

Red.addEventListener("click" , (btn) => {
    console.log("Red Clicked")
    Red.innerHTML = Red.style.backgroundColor = "red";
    document.body.style.backgroundColor =" Red"
})
Green.addEventListener("click" , (btn) => {
    console.log("Green Clicked")
    Green.innerHTML = Green.style.backgroundColor = "Green";
    document.body.style.backgroundColor ="Green"
})
Grey.addEventListener("click" , (btn) => {
    console.log("Grey Clicked")
    Grey.innerHTML =Grey.style.backgroundColor = "Grey";
    document.body.style.backgroundColor ="Grey"
})
Yellow.addEventListener("click" , (btn) => {
    console.log("Yellow Clicked")
    Yellow.innerHTML = Yellow.style.backgroundColor = "Yellow";
    document.body.style.backgroundColor ="Yellow"
})
Pink.addEventListener("click" , (btn) => {
    console.log("Pink Clicked")
    Pink.innerHTML = Pink.style.backgroundColor = "Pink";
    document.body.style.backgroundColor ="Pink"
})
Black.addEventListener("click" , (btn) => {
    console.log("Black Clicked")
    Black.innerHTML =Black.style.backgroundColor = "Black";
    document.body.style.backgroundColor =" Black"
})