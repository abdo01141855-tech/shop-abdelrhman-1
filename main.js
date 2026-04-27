const container = document.getElementById("products")
const search = document.getElementById("search")

let allproducts = []
let cart = JSON.parse(localStorage.getItem("cart")) || []
cart = cart.filter(function(item) { return item !== null })

fetch("https://dummyjson.com/products")
    .then(function(response) {
        return response.json()
    })
    .then(function(data) {
        allproducts = data.products
        displayproduct(allproducts)
    })

function displayproduct(products) {
    container.innerHTML = products.map(function(product) {
        return `
            <div class="product-card">
                <h3 class="title">${product.title}</h3>
                <p class="price">$${product.price}</p>
                <img src="${product.thumbnail}" width="100" class="thumbnail">
                <button onclick="addtocart(${product.id})">add to cart</button>
            </div>
        `
    }).join("")
}

function addtocart(id) {
    const product = allproducts.find(function(p) {
        return p.id === id
    })

    if (!product) return

    cart.push(product)
    localStorage.setItem("cart", JSON.stringify(cart))
    alert("added to cart")
}

function showcart() {
    container.innerHTML = ""

    if (cart.length === 0) {
        container.innerHTML = `
            <h2 class="empty-msg">cart is empty</h2>
            <button class="continue-btn" onclick="displayproduct(allproducts)">continue shopping</button>
        `
        return
    }

    let total = 0
    let html = ""

    cart.forEach(function(product) {
        total += product.price

        html += `
        <div class="product-card">
            <h3 class="title">${product.title}</h3>
            <p class="price">$${product.price}</p>
            <img src="${product.thumbnail}" width="100" class="thumbnail">
            <button onclick="removefromcart(${product.id})">remove from cart</button>
        </div>
        `
    })

    html += `
        <h2>Total: $${total.toFixed(2)}</h2>
        <button class="continue-btn" onclick="displayproduct(allproducts)">continue shopping</button>
        <button class="clearcart-btn" onclick="clearcart()">clear cart</button>
    `

    container.innerHTML = html
}
    function clearcart() {
        cart = []
        localStorage.removeItem("cart")
        showcart()
    }
    function removefromcart(id) {
        cart = cart.filter(function(product) {
            return product.id !== id
        })
        localStorage.setItem("cart", JSON.stringify(cart))
        showcart()
    }
    
    
    search.addEventListener("input", function() {
    const value = search.value.toLowerCase()
    const filtered = allproducts.filter(function(product) {
        return product.title.toLowerCase().includes(value)
    })
    displayproduct(filtered)
})