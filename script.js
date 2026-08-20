const products = [

    {
        id: 1,
        name: "Pro Laptop",
        category: "Laptops",
        price: 54999,
        icon: "💻",
        description:
            "Powerful laptop for work and entertainment."
    },

    {
        id: 2,
        name: "Wireless Headphones",
        category: "Audio",
        price: 3499,
        icon: "🎧",
        description:
            "Immersive sound with long battery life."
    },

    {
        id: 3,
        name: "Smart Watch",
        category: "Wearables",
        price: 4999,
        icon: "⌚",
        description:
            "Track your fitness and daily activities."
    },

    {
        id: 4,
        name: "Wireless Mouse",
        category: "Accessories",
        price: 1299,
        icon: "🖱️",
        description:
            "Smooth and precise wireless performance."
    },

    {
        id: 5,
        name: "Mechanical Keyboard",
        category: "Accessories",
        price: 2899,
        icon: "⌨️",
        description:
            "Responsive mechanical keys for productivity."
    },

    {
        id: 6,
        name: "4K Monitor",
        category: "Monitors",
        price: 23999,
        icon: "🖥️",
        description:
            "Crystal-clear 4K display for professionals."
    },

    {
        id: 7,
        name: "Tablet Pro",
        category: "Tablets",
        price: 31999,
        icon: "📱",
        description:
            "Lightweight tablet with a stunning display."
    },

    {
        id: 8,
        name: "Bluetooth Speaker",
        category: "Audio",
        price: 2199,
        icon: "🔊",
        description:
            "Portable speaker with powerful sound."
    }

];


let cart = [];


/* LOAD PRODUCTS */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        displayProducts(products);

    }
);


/* DISPLAY PRODUCTS */

function displayProducts(
    productList
) {

    const grid =
        document.getElementById(
            "productGrid"
        );

    if (!productList.length) {

        grid.innerHTML = `
            <p>
                No products found.
            </p>
        `;

        return;
    }


    grid.innerHTML =
        productList
            .map(
                product => `

                    <article
                        class="product-card">

                        <div
                            class="product-image">

                            ${product.icon}

                        </div>

                        <div
                            class="product-info">

                            <span
                                class="product-category">

                                ${product.category}

                            </span>

                            <h3>
                                ${product.name}
                            </h3>

                            <p
                                class="product-description">

                                ${product.description}

                            </p>

                            <div
                                class="product-bottom">

                                <span
                                    class="price">

                                    ₹${product.price.toLocaleString("en-IN")}

                                </span>

                                <button
                                    class="add-btn"
                                    onclick="addToCart(${product.id})">

                                    Add to Cart

                                </button>

                            </div>

                        </div>

                    </article>

                `
            )
            .join("");

}


/* SEARCH */

function searchProducts() {

    const value =
        document
            .getElementById(
                "searchInput"
            )
            .value
            .toLowerCase()
            .trim();


    const filtered =
        products.filter(
            product =>
                product.name
                    .toLowerCase()
                    .includes(value) ||

                product.category
                    .toLowerCase()
                    .includes(value)
        );


    displayProducts(
        filtered
    );

}


/* ADD TO CART */

function addToCart(
    productId
) {

    const product =
        products.find(
            item =>
                item.id === productId
        );


    if (!product) return;


    cart.push(product);


    updateCartCount();

    showToast(
        `${product.name} added to cart`
    );

}


/* CART COUNT */

function updateCartCount() {

    document.getElementById(
        "cartCount"
    ).textContent =
        cart.length;

}


/* OPEN CART */

function openCart() {

    const container =
        document.getElementById(
            "cartItems"
        );


    if (!cart.length) {

        container.innerHTML = `

            <div
                class="empty-cart">

                Your cart is empty.

            </div>

        `;

        document.getElementById(
            "cartTotal"
        ).textContent =
            "₹0";

    } else {

        container.innerHTML =
            cart.map(
                (product, index) => `

                    <div
                        class="cart-item">

                        <span>
                            ${product.icon}
                            ${product.name}
                        </span>

                        <strong>
                            ₹${product.price.toLocaleString("en-IN")}
                        </strong>

                    </div>

                `
            ).join("");


        const total =
            cart.reduce(
                (sum, product) =>
                    sum + product.price,
                0
            );


        document.getElementById(
            "cartTotal"
        ).textContent =
            `₹${total.toLocaleString("en-IN")}`;

    }


    document
        .getElementById(
            "cartModal"
        )
        .classList.add(
            "show"
        );

}


/* LOGIN */

function openLogin() {

    closeModals();

    document
        .getElementById(
            "loginModal"
        )
        .classList.add(
            "show"
        );

}


/* REGISTER */

function openRegister() {

    closeModals();

    document
        .getElementById(
            "registerModal"
        )
        .classList.add(
            "show"
        );

}


/* CLOSE */

function closeModals() {

    document
        .querySelectorAll(
            ".modal"
        )
        .forEach(
            modal =>
                modal.classList.remove(
                    "show"
                )
        );

}


/* SWITCH TO REGISTER */

function switchToRegister() {

    openRegister();

}


/* SWITCH TO LOGIN */

function switchToLogin() {

    openLogin();

}


/* REGISTER */

function register(
    event
) {

    event.preventDefault();


    const name =
        document.getElementById(
            "registerName"
        ).value;

    const password =
        document.getElementById(
            "registerPassword"
        ).value;

    const confirmPassword =
        document.getElementById(
            "registerConfirm"
        ).value;


    if (
        password !==
        confirmPassword
    ) {

        showToast(
            "Passwords do not match"
        );

        return;
    }


    showToast(
        `Welcome ${name}! Registration submitted.`
    );


    closeModals();

}


/* LOGIN */

function login(
    event
) {

    event.preventDefault();


    showToast(
        "Login request submitted"
    );


    closeModals();

}


/* CHECKOUT */

function checkout() {

    if (!cart.length) {

        showToast(
            "Your cart is empty"
        );

        return;
    }


    showToast(
        "Checkout request submitted"
    );

}


/* SCROLL */

function scrollToProducts() {

    document
        .getElementById(
            "products"
        )
        .scrollIntoView({
            behavior: "smooth"
        });

}


/* TOAST */

let toastTimer;

function showToast(
    message
) {

    const toast =
        document.getElementById(
            "toast"
        );

    toast.textContent =
        message;

    toast.classList.add(
        "show"
    );


    clearTimeout(
        toastTimer
    );


    toastTimer =
        setTimeout(
            () => {

                toast.classList.remove(
                    "show"
                );

            },
            2500
        );

}