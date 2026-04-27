console.log("JS Loaded");
async function Cart() {
  try {
    let response = await fetch("https://fakestoreapi.com/products");
    let data = await response.json();

    let cont = document.getElementById("container");

    data.forEach((ele) => {
      let div = document.createElement("div");

      div.innerHTML = `
        <img src="${ele.image}" width="150" height="150"/>
        <p><b>Category:</b> ${ele.category}</p>
        <p><b>Price:</b> ₹${ele.price}</p>
        <p><b>Rating:</b> ${ele.rating.rate}</p>
      `;

      

      cont.append(div);
    });

  } catch (error) {
    console.log(error);
  }
}

Cart();