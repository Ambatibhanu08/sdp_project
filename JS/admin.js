class StorageManager {
    static save(key, value) {
        localStorage.setItem(key, JSON.stringify(value));
    }
    static load(key, fallback) {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : fallback;
    }
}
class Product {
    constructor(id, name, price, image, desc) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.image = image;
        this.desc = desc;
    }
}
class CartItem extends Product {
    constructor(product, quantity = 1) {
        super(product.id, product.name, product.price, product.image, product.desc);
        this.quantity = quantity;
    }

    get total() {
        return this.price * this.quantity;
    }
}
class Cart {
    constructor() {
        this.items = StorageManager.load("cart", []);
    }
    add(product) {
        const found = this.items.find(item => item.id === product.id);
        if (found) found.quantity++;
        else this.items.push(new CartItem(product));
        this.save();
    }
    remove(id) {
        this.items = this.items.filter(item => item.id !== id);
        this.save();
    }
    updateQuantity(id, qty) {
        const item = this.items.find(i => i.id === id);
        if (item) {
            item.quantity = parseInt(qty);
            if (item.quantity <= 0) this.remove(id);
            this.save();
        }
    }
    clear() {
        this.items = [];
        this.save();
    }
    get total() {
        return this.items.reduce((sum, i) => sum + i.total, 0);
    }
    save() {
        StorageManager.save("cart", this.items);
        renderCart();
    }
}
const cart = new Cart();
let products = StorageManager.load("products", []);
function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme");
    const newTheme = current === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", newTheme);
    StorageManager.save("theme", newTheme);
}
document.documentElement.setAttribute("data-theme", StorageManager.load("theme", "light"));
document.getElementById("theme-toggle").addEventListener("click", toggleTheme);
function renderProducts() {
    const list = document.getElementById("productList");
    const catalog = document.getElementById("catalogGrid");
    list.innerHTML = "";
    catalog.innerHTML = "";
    products.forEach(p => {
        const div = document.createElement("div");
        div.className = "product-card";
        div.innerHTML = `
            <img src="${p.image || 'https://via.placeholder.com/60'}" alt="${p.name}">
            <div class="meta">
                <h3>${p.name}</h3>
                <p class="price">₹${p.price}</p>
                <button onclick="cart.add(${p.id})" class="btn-accent">Add to Cart</button>
            </div>
        `;
        list.appendChild(div);
        const card = document.createElement("div");
        card.className = "catalog-card";
        card.innerHTML = `
            <img src="${p.image || 'https://via.placeholder.com/100'}" alt="${p.name}">
            <h3>${p.name}</h3>
            <p>₹${p.price}</p>
        `;
        catalog.appendChild(card);
    });
}
function renderCart() {
    const container = document.getElementById("cartItems");
    const total = document.getElementById("cart-total");
    container.innerHTML = "";
    cart.items.forEach(item => {
        const div = document.createElement("div");
        div.className = "cart-item";
        div.innerHTML = `
            <img src="${item.image || 'https://via.placeholder.com/50'}">
            <div>
                <h4>${item.name}</h4>
                <p>₹${item.price} x ${item.quantity}</p>
                <input type="number" min="1" value="${item.quantity}" onchange="cart.updateQuantity(${item.id}, this.value)">
                <button onclick="cart.remove(${item.id})" class="btn-danger">Remove</button>
            </div>
        `;
        container.appendChild(div);
    });
    total.textContent = Total `${cart.total}`;
}
document.getElementById("productForm").addEventListener("submit", (e)=>{
    e.preventDefault();
    const id = Date.now();
    const name = document.getElementById("productName").value;
    const price = parseFloat(document.getElementById("productPrice").value);
    const image = document.getElementById("productImage").value;
    const desc = document.getElementById("productDesc").value;
    const product = new Product(id, name, price, image, desc);
    products.push(product);
    StorageManager.save("products", products);
    document.getElementById("productForm").reset();
    renderProducts();
});
document.getElementById("clearCartBtn").addEventListener("click", ()=>{ cart.clear(); });
renderProducts();
renderCart();