let products = [
    {id:1, name:"Laptop", price:50000},
    {id:2, name:"Mobile", price:20000},
    {id:3, name:"Headphones", price:2000},
    {id:4, name:"Keyboard", price:1500},
    {id:5, name:"Smart Watch", price:7000}
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function displayProducts(list = products){
    let html = "";
    list.forEach(p => {
        html += `
        <div class="product">
            <h3>${p.name}</h3>
            <p>₹ ${p.price}</p>
            <button onclick="addToCart(${p.id})">Add to Cart</button>
        </div>`;
    });
    document.getElementById("productList").innerHTML = html;
}

function addToCart(id){
    let product = products.find(p => p.id === id);
    let item = cart.find(c => c.id === id);

    if(item){
        item.qty++;
    } else {
        cart.push({...product, qty:1});
    }

    saveCart();
    updateCart();
}

function updateCart(){
    let html = "";
    let total = 0;
    let count = 0;

    cart.forEach(item => {
        total += item.price * item.qty;
        count += item.qty;

        html += `
        <div>
            ${item.name}
            <div>
                <button onclick="changeQty(${item.id}, -1)">-</button>
                ${item.qty}
                <button onclick="changeQty(${item.id}, 1)">+</button>
            </div>
            ₹ ${item.price * item.qty}
        </div><hr>`;
    });

    document.getElementById("cartItems").innerHTML = html;
    document.getElementById("total").innerText = total;
    document.getElementById("cartCount").innerText = count;
}

function changeQty(id, change){
    let item = cart.find(c => c.id === id);
    item.qty += change;

    if(item.qty <= 0){
        cart = cart.filter(c => c.id !== id);
    }

    saveCart();
    updateCart();
}

function clearCart(){
    cart = [];
    saveCart();
    updateCart();
}

function toggleCart(){
    document.getElementById("cartSidebar").classList.toggle("active");
}

function saveCart(){
    localStorage.setItem("cart", JSON.stringify(cart));
}

function searchProduct(){
    let keyword = document.getElementById("search").value.toLowerCase();
    let filtered = products.filter(p =>
        p.name.toLowerCase().includes(keyword)
    );
    displayProducts(filtered);
}

displayProducts();
updateCart();