let btn = document.getElementById("btn")
let unordered_list = document.getElementById("list")
let input = document.querySelector("input")

btn.addEventListener("click",()=>{
  if(input.value === ""){
      alert("enter something")
      return
  }
  let list = document.createElement("li")
  let delbtn = document.createElement("button")
  delbtn.innerHTML = "delete"

  delbtn.addEventListener("click",()=>{
    list.remove()
  })

  list.append(input.value)
  list.appendChild(delbtn)
  unordered_list.append(list)
  input.value = ""
})

let reset = document.getElementById("reset")
reset.addEventListener("click",()=>{
  unordered_list.innerHTML=""
})