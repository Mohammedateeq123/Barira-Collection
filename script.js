let cart = []
const products = [
    {
    name: "Cotton Suit",
    price: 1500,
    image:"https://womenplusindia.com/cdn/shop/files/4005_I.jpg?v=1712127111&width=850"
    },

     {
    name: "Saree",
    price: 2500,
    image:"https://pictures.kartmax.in/live/inside/800x800/sites/9s145MyZrWdIAwpU0JYS/product-images/beautiful_golden_saree_in_tissue_silk_17288028788402.jpg"
    },

     {
    name: "Pant and Shirt",
    price: 1200,
    image:"https://estilocus.com/cdn/shop/files/folder-43-change-namecasual-shirtmodel-pose-7240860.webp?v=1768916289&width=832"
    }
];

//LOAD PRODUCTS
function loadProducts() {
    const box = document.getElementById("products");
    if (!box || box.innerHTML.trim() !== "") return; // Prevent reloading if already loaded
    products.forEach((p,i)=> {
        box.innerHTML +=
        `<div class="card">
            <img src="${p.image}" alt="${p.name}">
            <h3>${p.name}</h3>
            <p>₹${p.price}</p>
            <button onclick="add(${i})">Add to Cart</button>
        </div>`
    })
}

//ADD TO CART
function add(i) {
    cart.push(products[i]);
    alert("Added to cart");
    updateCart();
}

//DISPLAY CART
function updateCart() {
    const cartItems = document.getElementById("cartItems");
    const total = document.getElementById("total");
    cartItems.innerHTML = "";
    let sum = 0;
    cart.forEach((item, index) => {
        sum += item.price;
        cartItems.innerHTML += `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">
            <h4>${item.name}</h4>
            <p>₹${item.price}</p>
            <button onclick="remove(${index})">Remove</button>
        </div>`;
    });
    total.textContent = `Total: ₹${sum}`;
}

//REMOVE FROM CART
function remove(index) {
    cart.splice(index, 1);
    updateCart();
}

//PAY
function pay() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    alert("Payment successful! Thank you for shopping.");
    cart = [];
    updateCart();
}

//PAGE SWITCH
function show(page){
    const sections = document.querySelectorAll("section");

    for (let i = 0; i < sections.length; i++){
        sections[i].classList.remove("active");
    }

    document.getElementById(page).classList.add("active")
        if (page == "home") {
            loadProducts();
        } else if (page == "cart") {
            updateCart();
        }
    }

    /* INIT */
window.addEventListener("load", loadProducts);