let products = []
let shoppingCart = []

async function getData() {
    const errorMessageContainer = document.getElementById('error-message')
    const filterButtonsContainer = document.getElementById('filter-buttons')
    errorMessageContainer.classList.add('d-none')
    filterButtonsContainer.classList.add('d-none')
    try{

        products = []
        const result = await fetch('data/products.json');
        const data = await result.json();
        products = data.products
        filterButtonsContainer.classList.remove('d-none')
    }
    catch{
        errorMessageContainer.classList.remove('d-none')
    }
}
getData().then(() => filterProducts('all'))

function filterProducts(category){
    const productsContainer = document.getElementById('product-list')
    productsContainer.innerHTML = ''
    if(products.length > 0){
        products.forEach((product) => {
            if(category == 'all' || product.category == category){
                productsContainer.innerHTML += `<div class="card" style="width: 26rem;">
                    <img src="${product.image}" class="card-img-top" alt="product image">
                    <div class="card-body">
                        <h5 class="card-title">${product.name} <span class="badge text-bg-secondary">&euro;${product.price.toFixed(2)}</span></h5>
                        <p class="card-text">${product.description}</p>
                        <a onclick="addProductOnclick(${product.id})" class="btn btn-dark">Add to cart</a>
                    </div>
                </div>`
            }
        })
    }
}

// https://www.w3schools.com/tags/att_global_data.asp
function filterOnClick(filter) {
    let category = filter.getAttribute("data-category");
    filterProducts(category)
}

function addProductOnclick(productId){
    const product = products.find((p) => p.id == productId)
    addProduct(product)
}
function addProduct(product){
    const item = shoppingCart.find((i) => i.id == product.id)
    if (item != undefined) {
        item.count++
        item.totalPrice = product.price * item.count
    } else {
        shoppingCart.push({
            id: product.id,
            name: product.name,
            count: 1,
            totalPrice: product.price,
        })
    }
    updateCart()
}

function updateCart() {
    const cartList = document.getElementById("cart-menu")
    const cartCounter = document.getElementById("cart-counter")
    if (shoppingCart.length > 0) {
        cartCounter.innerHTML = shoppingCart.length
        cartList.innerHTML = ''
        shoppingCart.forEach((item) => {
            cartList.innerHTML +=
            `<li>
                <div class="dropdown-item">
                    ${item.name} x${item.count} - <strong>&euro;${item.totalPrice.toFixed(2)}</strong> 
                    <a onclick="removeProductOnclick(${item.id})" class="btn btn-danger">Verwijderen</a>
                </div>
            </li>` 
        })
        const total = shoppingCart.reduce((accumulator, currentValue) => {
            return accumulator + currentValue.totalPrice;
            }, 0)
        cartList.innerHTML +=
        `<li><hr class="dropdown-divider"></li>
        <li><a class="dropdown-item" onclick="checkOut()">Check out <strong class="float-end">&euro;${total.toFixed(2)}</strong></a></li>`
    } else {
        cartCounter.innerHTML = 0
        cartList.innerHTML = `<li><a class="dropdown-item" href="#">No products found</a></li>`
    }
}

function removeProductOnclick(itemId){
    const index = shoppingCart.findIndex((i) => i.id == itemId)
    removeProduct(index)
}
function removeProduct(index){
    
    if (shoppingCart[index].count > 1) {
        const price = shoppingCart[index].totalPrice / shoppingCart[index].count
        shoppingCart[index].count--
        shoppingCart[index].totalPrice = price * shoppingCart[index].count
    } else {
        shoppingCart.pop(shoppingCart[index])
    }
    updateCart()
}

function checkOut(){
    alert('Thank you for your purchase!')
    shoppingCart = []
    updateCart()
}