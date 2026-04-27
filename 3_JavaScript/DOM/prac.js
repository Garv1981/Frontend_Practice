// let form = document.getElementById("form")
// form.addEventListener("submit",(e)=>{
//   e.preventDefault()
//   let h2 = document.querySelector("h2")
//   h2.innerText = "submitted successfully"
// })

// let inpValue = document.getElementById("name").value 
// document.getElementById("name").value = "" //for empty the input field

// let btn=document.querySelector("button")
// btn.addEventListener("mouseover",()=>{
//   let body = document.body
//   body.style.backgroundColor="black"
//   body.style.color="white"
// })

// btn.addEventListener("mouseout",()=>{
//   let body = document.body
//   body.style.backgroundColor="red"
//   body.style.color="white"
// })

// let input = document.getElementById("name")

// input.addEventListener("focus", () => {
//   input.style.backgroundColor = "yellow"
// })

// input.addEventListener("blur", () => {
//   input.style.backgroundColor = "white" 
// })

// input.addEventListener("keydown", (e) => {
//   console.log("Key pressed:", e.key)
// })

// let h1 = document.querySelector("h1")
// h1.classList.add("heading")
// h1.classList.remove("heading")

// let div = document.getElementById("box")
// let button = document.querySelector("button")
// button.addEventListener("click",()=>{
//     div.classList.toggle("lpu")
// })

let inc = document.getElementById("inc")
let dec = document.getElementById("dec")
let reset = document.getElementById("reset")
let count = 0
inc.addEventListener("click",()=>{
  let val = document.getElementById("value")
  count++;
  val.innerText = count
})
dec.addEventListener("click",()=>{
  let val = document.getElementById("value")
  if(count > 0){
    count--;
   val.innerText = count
  }
})
reset.addEventListener("click",()=>{
  let val = document.getElementById("value")
  count=0;
  val.innerText = count
})