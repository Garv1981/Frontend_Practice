async function handlePromise() {
  try {
    let response = await fetch("https://fakestoreapi.com/products")
    let data = await response.json()

    let output = ""

    data.forEach((e) => {
      output += `<h2>${e.price}</h2>`
    })

    document.getElementById("price").innerHTML = output

  } catch (error) {
    document.getElementById("price").innerText = error
  }
}

handlePromise()