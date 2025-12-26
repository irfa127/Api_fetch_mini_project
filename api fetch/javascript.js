// alert()
const con = document.getElementById("content")
fetch('https://dummyjson.com/products')
.then(res => res.json())
.then(data => {
    const product = data.products
    for(let i = 0; i < product.length ; i++){
        const div=document.createElement("div")
        div.className="cart"
        div.innerHTML =
        `
        <img src="${product[i].images[0]}"/>
        <h1>${product[i].title}</h1>
        <p> ${product[i].price}</p>
        <div class="jar">
        <button id="edit">edit</button>
        <button id="delete">delete</button>
    </div>`
        con.appendChild(div)


        // console.log(product[i].id,product[i].title,product[i].price,product[i].rating)
    }
    


});





