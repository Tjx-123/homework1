// Product Data
const products = [{
        id: 1,
        name: 'MacBook Pro 16"',
        category: "laptops",
        price: 2499,
        specs: "M3 Pro, 36GB RAM, 1TB SSD",
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&h=400&fit=crop"
    }, {
        id: 2,
        name: "Dell XPS 15",
        category: "laptops",
        price: 1899,
        specs: "Intel i9, 32GB RAM, 1TB SSD",
        image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600&h=400&fit=crop",
    },
    {
        id: 3,
        name: "Gaming Desktop Pro",
        category: "desktops",
        price: 2299,
        specs: "RTX 4080, Ryzen 9, 64GB RAM",
        image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=600&h=400&fit=crop",
    },
    {
        id: 4,
        name: 'iMac 24"',
        category: "desktops",
        price: 1699,
        specs: "M3, 16GB RAM, 512GB SSD",
        image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&h=400&fit=crop",
    },
    {
        id: 5,
        name: "Mechanical Keyboard",
        category: "accessories",
        price: 159,
        specs: "RGB Backlit, Cherry MX",
        image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=600&h=400&fit=crop",
    },
    {
        id: 6,
        name: "Gaming Mouse Pro",
        category: "accessories",
        price: 89,
        specs: "20000 DPI, Wireless",
        image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=600&h=400&fit=crop",
    },
    {
        id: 7,
        name: "ThinkPad X1 Carbon",
        category: "laptops",
        price: 1799,
        specs: "Intel i7, 16GB RAM, 512GB SSD",
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&h=400&fit=crop",
    },
    {
        id: 8,
        name: 'Ultrawide Monitor 34"',
        category: "accessories",
        price: 899,
        specs: "3440x1440, 144Hz, HDR",
        image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=600&h=400&fit=crop",
    },
    {
        id: 9,
        name: "Workstation Desktop",
        category: "desktops",
        price: 3499,
        specs: "Xeon W, RTX A5000, 128GB RAM",
        image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600&h=400&fit=crop",
    },
]

// Cart state
let cart = []

// DOM Elements
const productsGrid = document.getElementById("productsGrid")
const cartSidebar = document.getElementById("cartSidebar")
const cartBtn = document.getElementById("cartBtn")
const closeCart = document.getElementById("closeCart")
const cartItems = document.getElementById("cartItems")
const cartCount = document.getElementById("cartCount")
const totalAmount = document.getElementById("totalAmount")
const overlay = document.getElementById("overlay")
const checkoutBtn = document.getElementById("checkoutBtn")
const checkoutModal = document.getElementById("checkoutModal")
const closeCheckout = document.getElementById("closeCheckout")
const checkoutForm = document.getElementById("checkoutForm")
const navLinks = document.querySelectorAll(".nav-link")
const sortSelect = document.getElementById("sortSelect")

// Initialize
let currentCategory = "all"
let currentSort = "default"

// Render products
function renderProducts(productsToRender) {
    productsGrid.innerHTML = ""

    productsToRender.forEach((product) => {
        const productCard = document.createElement("div")
        productCard.className = "product-card"
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-specs">${product.specs}</p>
                <div class="product-footer">
                    <span class="product-price">$${product.price.toLocaleString()}</span>
                    <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                        Add to Cart
                    </button>
                </div>
            </div>
        `
        productsGrid.appendChild(productCard)
    })
}

// Filter and sort products
function filterAndSortProducts() {
    let filtered = products

    // Filter by category
    if (currentCategory !== "all") {
        filtered = filtered.filter((p) => p.category === currentCategory)
    }

    // Sort
    if (currentSort === "price-low") {
        filtered = [...filtered].sort((a, b) => a.price - b.price)
    } else if (currentSort === "price-high") {
        filtered = [...filtered].sort((a, b) => b.price - a.price)
    } else if (currentSort === "name") {
        filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name))
    }

    renderProducts(filtered)
}

// Add to cart
function addToCart(productId) {
    const product = products.find((p) => p.id === productId)
    const existingItem = cart.find((item) => item.id === productId)

    if (existingItem) {
        existingItem.quantity++
    } else {
        cart.push({...product, quantity: 1 })
    }

    updateCart()
    showNotification("Added to cart!")
}

// Update cart quantity
function updateQuantity(productId, delta) {
    const item = cart.find((item) => item.id === productId)
    if (item) {
        item.quantity += delta
        if (item.quantity <= 0) {
            removeFromCart(productId)
        } else {
            updateCart()
        }
    }
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter((item) => item.id !== productId)
    updateCart()
}

// Update cart UI
function updateCart() {
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)
    cartCount.textContent = totalItems

    // Update cart items
    if (cart.length === 0) {
        cartItems.innerHTML = '<div class="empty-cart">Your cart is empty</div>'
    } else {
        cartItems.innerHTML = cart
            .map(
                (item) => `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">$${item.price.toLocaleString()}</div>
                    <div class="cart-item-actions">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span class="quantity">${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                        <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
                    </div>
                </div>
            </div>
        `,
            )
            .join("")
    }

    // Update total
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
    totalAmount.textContent = `$${total.toLocaleString()}`
}

// Show notification
function showNotification(message) {
    const notification = document.createElement("div")
    notification.style.cssText = `
        position: fixed;
        top: 6rem;
        right: 2rem;
        background: var(--color-accent);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: var(--radius);
        font-weight: 600;
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `
    notification.textContent = message
    document.body.appendChild(notification)

    setTimeout(() => {
        notification.style.animation = "slideOut 0.3s ease"
        setTimeout(() => notification.remove(), 300)
    }, 2000)
}

// Event listeners
cartBtn.addEventListener("click", () => {
    cartSidebar.classList.add("active")
    overlay.classList.add("active")
})

closeCart.addEventListener("click", () => {
    cartSidebar.classList.remove("active")
    overlay.classList.remove("active")
})

overlay.addEventListener("click", () => {
    cartSidebar.classList.remove("active")
    checkoutModal.classList.remove("active")
    overlay.classList.remove("active")
})

checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) {
        showNotification("Your cart is empty!")
        return
    }
    checkoutModal.classList.add("active")
})

closeCheckout.addEventListener("click", () => {
    checkoutModal.classList.remove("active")
    overlay.classList.remove("active")
})

checkoutForm.addEventListener("submit", (e) => {
    e.preventDefault()
    showNotification("Order placed successfully!")
    cart = []
    updateCart()
    checkoutModal.classList.remove("active")
    cartSidebar.classList.remove("active")
    overlay.classList.remove("active")
    checkoutForm.reset()
})

// Category navigation
navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
        e.preventDefault()
        navLinks.forEach((l) => l.classList.remove("active"))
        link.classList.add("active")
        currentCategory = link.dataset.category
        filterAndSortProducts()
    })
})

// Sort
sortSelect.addEventListener("change", (e) => {
    currentSort = e.target.value
    filterAndSortProducts()
})

// Add keyframe animations
const style = document.createElement("style")
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`
document.head.appendChild(style)

// Initial render
filterAndSortProducts()
updateCart()