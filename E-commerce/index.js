//Product listing
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 29.99,
        category: "electronics",
        image: "https://plus.unsplash.com/premium_photo-1679513691485-711d030f7e94?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fEhlYWQlMjBwaG9uZXxlbnwwfHwwfHx8MA%3D%3D"
    },
    {
        id: 2,
        name: "Minimalist Watch",
        price: 49.99,
        category: "accessories",
        image: "https://images.unsplash.com/photo-1639006570490-79c0c53f1080?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHdhdGNofGVufDB8fDB8fHww"
    },
    {
        id: 3,
        name: "Sports Sneakers",
        price: 19.99,
        category: "lifestyle",
        image: "https://images.unsplash.com/photo-1637437757614-6491c8e915b5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8U3BvcnRzJTIwU25lYWtlcnN8ZW58MHx8MHx8fDA%3D"
    },
    {
        id: 4,
        name: "Stylish Sunglasses",
        price: 14.99,
        category: "accessories",
        image: "https://media.istockphoto.com/id/1265055165/photo/sunglasses-on-a-table.jpg?s=612x612&w=0&k=20&c=rQr3q1J32ZlFdZIAzOKhLJrUssU5hf1AeejgKRrxyME="
    },
    {
        id: 5,
        name: "Gaming Headphones",
        price: 59.99,
        category: "electronics",
        image: "https://media.istockphoto.com/id/1182209797/photo/close-view-of-wireless-black-gaming-headphones-with-microphone-isolated-on-white-background.jpg?s=612x612&w=0&k=20&c=lpY2F0QiHFVNiTQb0iHIxiy9U9CTagpExdvWQduUoRk="
    },
    {
        id: 6,
        name: "Indoor Plant Pot",
        price: 24.99,
        category: "lifestyle",
        image: "https://media.istockphoto.com/id/1458865101/photo/money-tree-succulent-plant-with-thick-leaves-potted-as-decorative-houseplant-in-a-wide.jpg?s=612x612&w=0&k=20&c=bqiy9ut_xWN9YKNirsiIzuJt7LHwt8uOoksoqzIkfDw="
    },
    {
        id: 7,
        name: "Leather Shoes",
        price: 89.99,
        category: "lifestyle",
        image: "https://media.istockphoto.com/id/172417586/photo/elegant-black-leather-shoes.jpg?s=612x612&w=0&k=20&c=c_tTljwbu2m0AGxwb27NxCgG0Y2Cv-C4v8q6V36RYbw="
    },
    {
        id: 8,
        name: "Instant Camera",
        price: 79.99,
        category: "electronics",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4ZjpQ1b_Zp0Vz5n8e2IS3vdtfWKGjquNMnw&s"
    },
    {
        id: 9,
        name: "Travel Backpack",
        price: 39.99,
        category: "accessories",
        image: "https://media.istockphoto.com/id/1190822992/photo/3d-travel-suitcase-on-blue-background.jpg?s=612x612&w=0&k=20&c=oGa8lSi1zB56MKcucDvxuKesCXuV9YvHtJaQ_Oo4yKc="
    },
    {
        id: 10,
        name: "Water Bottle",
        price: 12.99,
        category: "lifestyle",
        image: "https://media.istockphoto.com/id/1789083024/photo/white-gray-and-black-thermos-bottles-aluminium-thermos-bottle-on-white-background-3d.jpg?s=612x612&w=0&k=20&c=OpeGFxGxUpTT_0X7wdJTjowiOJkDWe7nwc4L0poFAmc="
    },
    {
        id: 11,
        name: "Luxury Perfume",
        price: 69.99,
        category: "accessories",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9lBH83Y1tE5fU30K7ZMlkNqthT6blHEKOGA&s"
    },
    {
        id: 12,
        name: "Tablet Device",
        price: 299.99,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500&auto=format&fit=crop&q=60"
    },
    {
        id: 13,
        name: "Cosmetic Cream",
        price: 18.99,
        category: "lifestyle",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7SLvYRqvJDXMCNi7GVTUyCI-JjlEkvaHfRHoScQhB7Q&s"
    },
    {
        id: 14,
        name: "Bluetooth Earbuds",
        price: 34.99,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&auto=format&fit=crop&q=60"
    },
    {
        id: 15,
        name: "Mechanical Keyboard",
        price: 89.99,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=500&auto=format&fit=crop&q=60"
    },
    {
        id: 16,
        name: "Wireless Gaming Mouse",
        price: 45.99,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500&auto=format&fit=crop&q=60"
    },
    {
        id: 17,
        name: "Smart Speaker",
        price: 49.99,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1543512214-318c7553f230?w=500&auto=format&fit=crop&q=60"
    },
    {
        id: 18,
        name: "4K Action Camera",
        price: 129.99,
        category: "electronics",
        image: "https://assets.kmart.com.au/transform/bc6d872e-a5a5-4e3f-9a50-6b9edec30503/43598205-1?io=transform:fit,width:3840,height:4800&quality=90"
    },
    {
        id: 19,
        name: "Leather Wallet",
        price: 25.00,
        category: "accessories",
        image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=500&auto=format&fit=crop&q=60"
    },
    {
        id: 20,
        name: "Coffee Mug Warmer",
        price: 19.99,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500&auto=format&fit=crop&q=60"
    },
    {
        id: 21,
        name: "Smart Fitness Watch",
        price: 119.99,
        category: "accessories",
        image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=500&auto=format&fit=crop&q=60"
    },
    {
        id: 22,
        name: "Premium Drone 4K",
        price: 499.99,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1527977966376-1c8408f9f108?w=500&auto=format&fit=crop&q=60"
    },
    {
        id: 23,
        name: "Ergonomic Office Chair",
        price: 189.50,
        category: "lifestyle",
        image: "https://www.aadinathfurniture.com/wp-content/uploads/2025/08/Premium-Leather-MB-Ergonomic-Office-Chair-in-Brown-Color.png"
    },
    {
        id: 24,
        name: "LED Desk Lamp",
        price: 29.99,
        category: "lifestyle",
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&auto=format&fit=crop&q=60"
    },
    {
        id: 25,
        name: "Portable Power Bank",
        price: 39.99,
        category: "electronics",
        image: "https://media.cnn.com/api/v1/images/stellar/prod/iniu-pawsible-p41l-e2-power-bank.jpg?c=16x9&q=h_720,w_1280,c_fill"
    },
    {
        id: 26,
        name: "USB-C Hub Adapter",
        price: 24.99,
        category: "electronics",
        image: "https://foxin.in/cdn/shop/files/HUB_3.png?v=1775200827&width=1920"
    },
    {
        id: 27,
        name: "Leather Laptop Sleeve",
        price: 45.00,
        category: "accessories",
        image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=500&auto=format&fit=crop&q=60"
    },
    {
        id: 28,
        name: "Scented Soy Candle",
        price: 15.99,
        category: "lifestyle",
        image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=500&auto=format&fit=crop&q=60"
    },
    {
        id: 29,
        name: "Stainless Steel Cutlery Set",
        price: 34.50,
        category: "lifestyle",
        image: "https://arttdinox.com/cdn/shop/files/6_c75096f1-3c98-42ac-8669-c64e2d7a317c.jpg?v=1744779907&width=640"
    },
    {
        id: 30,
        name: "Minimalist Leather Backpack",
        price: 95.00,
        category: "accessories",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&auto=format&fit=crop&q=60"
    }
];

const productContainer = document.getElementById('product-container');
function renderProducts(productsList) {
    productContainer.innerHTML = "";
    productsList.forEach((product) => {
        const card = document.createElement('div');
        card.classList.add('product-card');
        card.innerHTML = `
        <img src = "${product.image}" alt = "${product.name}">
        <h3>${product.name}</h3>
        <p>$${product.price.toFixed(2)}</p>
        <button class="add-to-cart-btn" data-id="${product.id}">Add to Cart</button>
        `
        productContainer.appendChild(card);
    });
}

renderProducts(products);

// side baar cart
const cartToggleBtn = document.getElementById('cart-toggle-btn');
const cartCloseBtn = document.getElementById('cart-close-btn');
const cartDrawer = document.getElementById('cart-drawer');
const cartOverlay = document.getElementById('cart-overlay');
function openCart() {
    cartDrawer.classList.add('open');
    cartOverlay.classList.add('open');
}
function closeCart() {
    cartDrawer.classList.remove('open');
    cartOverlay.classList.remove('open');
}

cartToggleBtn.addEventListener('click', openCart);
cartCloseBtn.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);


// Cart State Management
let cart = JSON.parse(localStorage.getItem('PURES_SHOP_CART') || '[]');
// initialize cart UI from stored state (moved below DOM refs)
productContainer.addEventListener('click', (e) => {
    const addBtn = e.target.closest('.add-to-cart-btn');
    if (addBtn) {
        const productId = parseInt(addBtn.getAttribute('data-id'));
        addToCart(productId);
    }
});

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    updateCartUI();

    openCart();
}
const cartItemsContainer = document.getElementById('cart-items-container');
const cartTotalPrice = document.getElementById('cart-total-price');

// initialize cart UI from stored state
updateCartUI();

function updateCartUI() {
    localStorage.setItem('PURES_SHOP_CART', JSON.stringify(cart));
    cartItemsContainer.innerHTML = "";
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `<p class = "empty-msg">Your cart is currently empty.</p>`
        cartTotalPrice.innerHTML = "$0.00";
        cartToggleBtn.innerHTML = "Cart (0)";
        return;
    }
    
    
    let totalItemsCount = 0;
    let totalPriceSum = 0;

    cart.forEach(item => {
        totalItemsCount += item.quantity;
        totalPriceSum += item.price * item.quantity;

        const cartItemDiv = document.createElement('div');
        cartItemDiv.classList.add('cart-item');

        cartItemDiv.innerHTML = `
     <img src = "${item.image}" alt = "${item.name}">
     <div class = "cart-item-details">
     <h4>${item.name}</h4>
     <p>$${item.price.toFixed(2)} x ${item.quantity}</p>
     </div>
     <button class = "remove-item-btn" data-id="${item.id}">&times;</button>
    `;
        cartItemsContainer.appendChild(cartItemDiv);
    });

    cartToggleBtn.innerHTML = `Cart (${totalItemsCount})`;
    cartTotalPrice.innerHTML = `$${totalPriceSum.toFixed(2)}`;
}
cartItemsContainer.addEventListener('click', (e) => {
    const removeBtn = e.target.closest('.remove-item-btn');
    if (removeBtn) {
        const idToRemove = parseInt(removeBtn.getAttribute('data-id'));

        cart = cart.filter(item => item.id !== idToRemove);
        updateCartUI();
    }
});

// Combine Live Search & Category Filter

const searchInput = document.getElementById('search-input');
const categoryButtons = document.querySelectorAll('.filter-btn');

let activeCategory = 'all';
let searchQuery = '';

function filterAndRenderProduct() {
    const filterProducts = products.filter(product => {
       
        const matchesCategory = (activeCategory === 'all') || (product.category === activeCategory);

        const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());

        return matchesCategory && matchesSearch;
    });
    renderProducts(filterProducts);
}

searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    filterAndRenderProduct();
});

categoryButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        categoryButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        activeCategory = btn.getAttribute('data-category');

        filterAndRenderProduct();
    });
});






// --- Level 8: Form Validation & Checkout UI Control ---

const checkoutModal = document.getElementById('checkout-modal');
const checkoutCloseBtn = document.getElementById('checkout-close-btn');
const proceedToCheckoutBtn = document.querySelector('.checkout-btn');
const checkoutForm = document.getElementById('checkout-form');

// Open Checkout Modal
proceedToCheckoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        alert("Your cart is empty! Add products before checking out.");
        return;
    }
    closeCart(); // Close the sidebar first
    checkoutModal.classList.add('open');
});

// Close Checkout Modal
checkoutCloseBtn.addEventListener('click', () => {
    checkoutModal.classList.remove('open');
});

// Intercept Submit Action for Validation
checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Stop page refresh

    // Fetch values from inputs
    const nameVal = document.getElementById('user-name').value.trim();
    const emailVal = document.getElementById('user-email').value.trim();
    const addressVal = document.getElementById('user-address').value.trim();
    const cardVal = document.getElementById('card-number').value.trim();

    let isFormValid = true;

    // 1. Name Validation
    if (nameVal.length < 3) {
        document.getElementById('user-name').parentElement.classList.add('invalid');
        isFormValid = false;
    } else {
        document.getElementById('user-name').parentElement.classList.remove('invalid');
    }

    // 2. Email Validation (Using Regular Expression)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailVal)) {
        document.getElementById('user-email').parentElement.classList.add('invalid');
        isFormValid = false;
    } else {
        document.getElementById('user-email').parentElement.classList.remove('invalid');
    }

    // 3. Address Validation
    if (addressVal === "") {
        document.getElementById('user-address').parentElement.classList.add('invalid');
        isFormValid = false;
    } else {
        document.getElementById('user-address').parentElement.classList.remove('invalid');
    }

    // 4. Card Validation (Exactly 16 digits numerical value rule)
    const cardRegex = /^\d{16}$/;
    if (!cardRegex.test(cardVal)) {
        document.getElementById('card-number').parentElement.classList.add('invalid');
        isFormValid = false;
    } else {
        document.getElementById('card-number').parentElement.classList.remove('invalid');
    }

    // Processing validation outcome
    if (isFormValid) {
        // Run asynchronous checkout flow simulation
        simulateAsyncPayment();
    }
}); // End of Form Event Listener

// --- Level 9: Async Payment Engine Simulation ---
async function simulateAsyncPayment() {
    const formElement = document.getElementById('checkout-form');
    const loaderElement = document.getElementById('loader-container');
    const successElement = document.getElementById('success-container');

    formElement.style.display = 'none';
    loaderElement.style.display ='flex';

    try {
        await new Promise((resolve)  =>  setTimeout(resolve,3000) );

        loaderElement.style.display = 'none';
        successElement.style.display = 'flex';

        cart = [];
        updateCartUI();
        formElement.reset();
    }
    catch (error) {
        console.error('payment pipeline failure:', error);
        alert('Something went wrong with the transaction. Please try again.');
        formElement.style.display = "block";
        loaderElement.style.display = 'none';
    }
}

document.getElementById('close-success-btn').addEventListener('click', () => {
    checkoutModal.classList.remove('open');

    setTimeout(() => {
        const successEl = document.getElementById('success-container');
        if (successEl) successEl.style.display = 'none';
        const formEl = document.getElementById('checkout-form');
        if (formEl) formEl.style.display = 'block';
    }, 400);
});