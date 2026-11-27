/* ==================================
   NEITH CLOTHING CO.
   MAIN JAVASCRIPT
================================== */


/* CONFIGURATION */

const CONFIG = {

    whatsapp: "201000000000",

    instagram: "#",
    facebook: "#",
    tiktok: "#",

    currency: "EGP"

};


/* PRODUCTS */

const products = [

    {
        id: "iv-001",
        name: "Teddy Collar Sweatshirt",
        category: "polo",
        price: 899,
        image: "assets/p1.jpg",
        sizes: ["S", "M", "L", "XL", "XXL"]
    },

    {
        id: "iv-002",
        name: "Burgundy Teddy Sweatshirt",
        category: "polo",
        price: 899,
        image: "assets/p2.jpg",
        sizes: ["S", "M", "L", "XL", "XXL"]
    },

    {
        id: "iv-003",
        name: "New York Raglan Hoodie",
        category: "hoodie",
        price: 999,
        image: "assets/p3.jpg",
        sizes: ["S", "M", "L", "XL", "XXL"]
    },

    {
        id: "iv-004",
        name: "Contrast Collar Sweatshirt",
        category: "polo",
        price: 849,
        image: "assets/p4.jpg",
        sizes: ["S", "M", "L", "XL", "XXL"]
    },

    {
        id: "iv-005",
        name: "Two Tone Crewneck",
        category: "sweatshirt",
        price: 849,
        image: "assets/p5.jpg",
        sizes: ["S", "M", "L", "XL", "XXL"]
    },

    {
        id: "iv-006",
        name: "Stripe Rugby Sweatshirt",
        category: "polo",
        price: 899,
        image: "assets/p6.jpg",
        sizes: ["S", "M", "L", "XL", "XXL"]
    },

    {
        id: "iv-007",
        name: "Varsity Polo Sweatshirt",
        category: "polo",
        price: 899,
        image: "assets/p7.jpg",
        sizes: ["S", "M", "L", "XL", "XXL"]
    },

    {
        id: "iv-008",
        name: "Raglan Crewneck",
        category: "sweatshirt",
        price: 849,
        image: "assets/p8.jpg",
        sizes: ["S", "M", "L", "XL", "XXL"]
    },

    {
        id: "iv-009",
        name: "Essential Crewneck Burgundy",
        category: "sweatshirt",
        price: 799,
        image: "assets/p9.jpg",
        sizes: ["S", "M", "L", "XL", "XXL"]
    }

];


/* SHIPPING PRICES */

const shippingPrices = {

    "Cairo": 60,
    "Giza": 60,
    "Alexandria": 70,
    "Qalyubia": 65,
    "Sharqia": 75,
    "Dakahlia": 75,
    "Gharbia": 75,
    "Monufia": 70,
    "Beheira": 80,
    "Kafr El Sheikh": 80,
    "Damietta": 80,
    "Port Said": 80,
    "Ismailia": 75,
    "Suez": 75,
    "Fayoum": 85,
    "Beni Suef": 90,
    "Minya": 100,
    "Assiut": 110,
    "Sohag": 120,
    "Qena": 130,
    "Luxor": 140,
    "Aswan": 150,
    "Red Sea": 130,
    "New Valley": 160,
    "Matrouh": 130,
    "North Sinai": 150,
    "South Sinai": 150

};


/* CART */

let cart = JSON.parse(localStorage.getItem("neithCart")) || [];

let selectedProduct = null;

let selectedSize = null;

let modalQuantity = 1;


/* FORMAT PRICE */

function formatPrice(price) {

    return price.toLocaleString("en-US") + " " + CONFIG.currency;

}


/* SAVE CART */

function saveCart() {

    localStorage.setItem("neithCart", JSON.stringify(cart));

    updateCart();

}


/* RENDER PRODUCTS */

function renderProducts(list = products) {

    const grid = document.getElementById("productsGrid");

    grid.innerHTML = "";

    list.forEach(product => {

        grid.innerHTML += `

            <div class="product-card"
                 onclick="openProduct('${product.id}')">

                <div class="product-image">

                    <img
                        src="${product.image}"
                        alt="${product.name}"
                        loading="lazy"
                        onerror="this.src='assets/logo.jpeg'"
                    >

                </div>

                <div class="product-info">

                    <div>

                        <h3 class="product-name">
                            ${product.name}
                        </h3>

                        <p class="product-category">
                            ${product.category.toUpperCase()}
                        </p>

                    </div>

                    <div class="product-price">
                        ${formatPrice(product.price)}
                    </div>

                </div>

            </div>

        `;

    });

}


/* FILTER PRODUCTS */

function filterProducts(category, button) {

    document.querySelectorAll(".filter-btn").forEach(btn => {

        btn.classList.remove("active");

    });

    button.classList.add("active");

    if (category === "all") {

        renderProducts();

    } else {

        const filtered = products.filter(product => {

            return product.category === category;

        });

        renderProducts(filtered);

    }

}


/* OPEN PRODUCT */

function openProduct(id) {

    selectedProduct = products.find(p => p.id === id);

    selectedSize = null;

    modalQuantity = 1;

    document.getElementById("modalImage").src =
        selectedProduct.image;

    document.getElementById("modalName").textContent =
        selectedProduct.name;

    document.getElementById("modalPrice").textContent =
        formatPrice(selectedProduct.price);

    document.getElementById("modalDescription").textContent =
        "A timeless piece from the NEITH collection. Designed with comfort, quality and individuality in mind.";

    document.getElementById("modalQuantity").textContent = 1;

    const sizeContainer = document.getElementById("sizeOptions");

    sizeContainer.innerHTML = "";

    selectedProduct.sizes.forEach(size => {

        sizeContainer.innerHTML += `

            <button
                class="size-btn"
                onclick="selectSize('${size}',this)">

                ${size}

            </button>

        `;

    });

    document.getElementById("productModal").classList.add("show");

}


/* CLOSE PRODUCT */

function closeProductModal() {

    document.getElementById("productModal").classList.remove("show");

}


/* SELECT SIZE */

function selectSize(size, button) {

    selectedSize = size;

    document.querySelectorAll(".size-btn").forEach(btn => {

        btn.classList.remove("selected");

    });

    button.classList.add("selected");

}


/* MODAL QUANTITY */

function changeModalQuantity(number) {

    modalQuantity += number;

    if (modalQuantity < 1) {

        modalQuantity = 1;

    }

    document.getElementById("modalQuantity").textContent =
        modalQuantity;

}


/* ADD TO CART */

function addToCart() {

    if (!selectedSize) {

        alert("Please select a size first.");

        return;

    }

    const existingItem = cart.find(item => {

        return item.id === selectedProduct.id &&
               item.size === selectedSize;

    });

    if (existingItem) {

        existingItem.quantity += modalQuantity;

    } else {

        cart.push({

            id: selectedProduct.id,

            name: selectedProduct.name,

            image: selectedProduct.image,

            price: selectedProduct.price,

            size: selectedSize,

            quantity: modalQuantity

        });

    }

    saveCart();

    closeProductModal();

    openCart();

}


/* UPDATE CART */

function updateCart() {

    const container = document.getElementById("cartItems");

    const count = cart.reduce((total, item) => {

        return total + item.quantity;

    }, 0);

    document.getElementById("cartCount").textContent = count;

    if (cart.length === 0) {

        container.innerHTML = `
            <div class="empty-cart">
                Your bag is currently empty.
            </div>
        `;

    } else {

        container.innerHTML = "";

        cart.forEach((item, index) => {

            container.innerHTML += `

                <div class="cart-item">

                    <img src="${item.image}" alt="${item.name}"
                         onerror="this.src='assets/logo.jpeg'">

                    <div class="cart-item-details">

                        <h4>${item.name}</h4>

                        <p>Size: ${item.size}</p>

                        <p>${formatPrice(item.price)}</p>

                        <div class="cart-item-bottom">

                            <div class="cart-qty">

                                <button onclick="changeCartQuantity(${index},-1)">−</button>

                                <span>${item.quantity}</span>

                                <button onclick="changeCartQuantity(${index},1)">+</button>

                            </div>

                            <button onclick="removeFromCart(${index})">
                                REMOVE
                            </button>

                        </div>

                    </div>

                </div>

            `;

        });

    }

    const subtotal = getSubtotal();

    document.getElementById("cartSubtotal").textContent =
        formatPrice(subtotal);

}


/* SUBTOTAL */

function getSubtotal() {

    return cart.reduce((total, item) => {

        return total + (item.price * item.quantity);

    }, 0);

}


/* CHANGE CART QUANTITY */

function changeCartQuantity(index, amount) {

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {

        cart.splice(index, 1);

    }

    saveCart();

}


/* REMOVE ITEM */

function removeFromCart(index) {

    cart.splice(index, 1);

    saveCart();

}


/* OPEN CART */

function openCart() {

    document.getElementById("cartDrawer").classList.add("open");

    document.getElementById("cartOverlay").classList.add("show");

}


/* CLOSE CART */

function closeCart() {

    document.getElementById("cartDrawer").classList.remove("open");

    document.getElementById("cartOverlay").classList.remove("show");

}


/* GOVERNORATES */

function loadGovernorates() {

    const select = document.getElementById("customerGovernorate");

    Object.keys(shippingPrices).forEach(governorate => {

        const option = document.createElement("option");

        option.value = governorate;

        option.textContent = governorate;

        select.appendChild(option);

    });

}


/* CHECKOUT */

function goToCheckout() {

    if (cart.length === 0) {

        alert("Your bag is empty.");

        return;

    }

    closeCart();

    document.getElementById("checkoutOverlay").classList.add("show");

    updateCheckout();

}


/* CLOSE CHECKOUT */

function closeCheckout() {

    document.getElementById("checkoutOverlay").classList.remove("show");

}


/* UPDATE CHECKOUT */

function updateCheckout() {

    const subtotal = getSubtotal();

    const governorate =
        document.getElementById("customerGovernorate").value;

    const shipping = shippingPrices[governorate] || 0;

    document.getElementById("checkoutSubtotal").textContent =
        formatPrice(subtotal);

    document.getElementById("checkoutShipping").textContent =
        formatPrice(shipping);

    document.getElementById("checkoutTotal").textContent =
        formatPrice(subtotal + shipping);

}


/* GOVERNORATE CHANGE */

document.getElementById("customerGovernorate")
    .addEventListener("change", updateCheckout);


/* SEND ORDER */

document.getElementById("checkoutForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        if (cart.length === 0) {

            alert("Your bag is empty.");

            return;

        }

        const name =
            document.getElementById("customerName").value.trim();

        const phone =
            document.getElementById("customerPhone").value.trim();

        const governorate =
            document.getElementById("customerGovernorate").value;

        const address =
            document.getElementById("customerAddress").value.trim();

        const notes =
            document.getElementById("customerNotes").value.trim();

        if (!governorate) {

            alert("Please select your governorate.");

            return;

        }

        const subtotal = getSubtotal();

        const shipping = shippingPrices[governorate];

        const total = subtotal + shipping;

        let message = `*NEW ORDER - NEITH CLOTHING CO.*\n\n`;

        message += `*CUSTOMER DETAILS*\n`;

        message += `Name: ${name}\n`;

        message += `Phone: ${phone}\n`;

        message += `Governorate: ${governorate}\n`;

        message += `Address: ${address}\n`;

        message += `Notes: ${notes || "None"}\n\n`;

        message += `*ORDER DETAILS*\n\n`;

        cart.forEach((item, index) => {

            message += `${index + 1}. ${item.name}\n`;

            message += `Size: ${item.size}\n`;

            message += `Quantity: ${item.quantity}\n`;

            message += `Price: ${formatPrice(item.price * item.quantity)}\n\n`;

        });

        message += `Subtotal: ${formatPrice(subtotal)}\n`;

        message += `Shipping: ${formatPrice(shipping)}\n`;

        message += `*TOTAL: ${formatPrice(total)}*\n`;

        const whatsappURL =
            "https://wa.me/" +
            CONFIG.whatsapp +
            "?text=" +
            encodeURIComponent(message);

        document.getElementById("checkoutOverlay").classList.remove("show");

        document.getElementById("successScreen").classList.add("show");

        window.open(whatsappURL, "_blank");

    });


/* FINISH ORDER */

function finishOrder() {

    cart = [];

    saveCart();

    document.getElementById("successScreen").classList.remove("show");

    document.getElementById("checkoutForm").reset();

    updateCheckout();

    window.location.hash = "shop";

}


/* MOBILE MENU */

function toggleMenu() {

    document.getElementById("navLinks").classList.toggle("show");

}


/* SOCIAL LINKS */

document.getElementById("instagramLink").href =
    CONFIG.instagram;

document.getElementById("facebookLink").href =
    CONFIG.facebook;

document.getElementById("tiktokLink").href =
    CONFIG.tiktok;


/* INITIALIZE */

renderProducts();

loadGovernorates();

updateCart();
