
/* =========================================
   VELORA — MAIN JAVASCRIPT
========================================= */


const products = [
    // =====================================
    // 12 EASTERN WEAR PRODUCTS
    // =====================================

    {
        id: 1,
        name: "The Noor Ensemble",
        category: "Eastern Wear",
        price: 8500,
        image: "https://images.pexels.com/photos/25184999/pexels-photo-25184999.jpeg?auto=compress&cs=tinysrgb&w=900"
    },
    {
        id: 2,
        name: "The Ivory Muse",
        category: "Eastern Wear",
        price: 9200,
        image: "https://images.pexels.com/photos/25185000/pexels-photo-25185000.jpeg?auto=compress&cs=tinysrgb&w=900"
    },
    {
        id: 3,
        name: "Sage Garden Suit",
        category: "Eastern Wear",
        price: 7800,
        image: "https://images.pexels.com/photos/22064214/pexels-photo-22064214.jpeg?auto=compress&cs=tinysrgb&w=900"
    },
    {
        id: 4,
        name: "The Azure Edit",
        category: "Eastern Wear",
        price: 8900,
        image: "https://images.pexels.com/photos/22064197/pexels-photo-22064197.jpeg?auto=compress&cs=tinysrgb&w=900"
    },
    {
        id: 5,
        name: "Blush Reverie",
        category: "Eastern Wear",
        price: 10500,
        image: "https://images.pexels.com/photos/22064212/pexels-photo-22064212.jpeg?auto=compress&cs=tinysrgb&w=900"
    },
    {
        id: 6,
        name: "The Heritage Suit",
        category: "Eastern Wear",
        price: 12500,
        image: "https://images.pexels.com/photos/27603164/pexels-photo-27603164.jpeg?auto=compress&cs=tinysrgb&w=900"
    },
    {
        id: 7,
        name: "Emerald Signature",
        category: "Eastern Wear",
        price: 14500,
        image: "https://images.pexels.com/photos/31874456/pexels-photo-31874456.jpeg?auto=compress&cs=tinysrgb&w=900"
    },
    {
        id: 8,
        name: "The Rosewood Ensemble",
        category: "Eastern Wear",
        price: 11800,
        image: "https://images.pexels.com/photos/36325834/pexels-photo-36325834.jpeg?auto=compress&cs=tinysrgb&w=900"
    },
    {
        id: 9,
        name: "Midnight Velvet",
        category: "Eastern Wear",
        price: 16000,
        image: "https://images.pexels.com/photos/29413539/pexels-photo-29413539.jpeg?auto=compress&cs=tinysrgb&w=900"
    },
    {
        id: 10,
        name: "The Pearl Lawn",
        category: "Eastern Wear",
        price: 7500,
        image: "https://images.pexels.com/photos/20791992/pexels-photo-20791992.jpeg?auto=compress&cs=tinysrgb&w=900"
    },
    {
        id: 11,
        name: "Celeste Embroidered Suit",
        category: "Eastern Wear",
        price: 9800,
        image: "https://images.pexels.com/photos/20792010/pexels-photo-20792010.jpeg?auto=compress&cs=tinysrgb&w=900"
    },
    {
        id: 12,
        name: "The Opulent Edit",
        category: "Eastern Wear",
        price: 15500,
        image: "https://images.pexels.com/photos/34510304/pexels-photo-34510304.jpeg?auto=compress&cs=tinysrgb&w=900"
    },


    // =====================================
    // 12 FINE JEWELLERY PRODUCTS
    // =====================================
{
    id: 13,
    name: "Golden Hour Ring Collection",
    category: "Jewellery",
    price: 4500,
    image: "https://images-cdn.ubuy.ae/683b5d8eff86cd15f900f72e-chicutie-gold-knuckle-rings-set-for.jpg"
},
    {
        id: 14,
        name: "The Classic Gold Set",
        category: "Jewellery",
        price: 5200,
        image: "https://images.pexels.com/photos/29502923/pexels-photo-29502923.jpeg?auto=compress&cs=tinysrgb&w=900"
    },
    {
        id: 15,
        name: "Golden Aura Earrings",
        category: "Jewellery",
        price: 2800,
        image: "https://images.pexels.com/photos/27954777/pexels-photo-27954777.jpeg?auto=compress&cs=tinysrgb&w=900"
    },
    {
        id: 16,
        name: "Rose Gold Elegance",
        category: "Jewellery",
        price: 3900,
        image: "https://images.pexels.com/photos/23859380/pexels-photo-23859380.jpeg?auto=compress&cs=tinysrgb&w=900"
    },
    {
        id: 17,
        name: "Emerald Heritage Set",
        category: "Jewellery",
        price: 6500,
        image: "https://images.pexels.com/photos/17298688/pexels-photo-17298688.jpeg?auto=compress&cs=tinysrgb&w=900"
    },
    {
        id: 18,
        name: "The Royal Collection",
        category: "Jewellery",
        price: 7800,
        image: "https://images.pexels.com/photos/32989027/pexels-photo-32989027.jpeg?auto=compress&cs=tinysrgb&w=900"
    },
    {
        id: 19,
        name: "Pearl Charm",
        category: "Jewellery",
        price: 3500,
        image: "https://images.pexels.com/photos/33222147/pexels-photo-33222147.jpeg?auto=compress&cs=tinysrgb&w=900"
    },
    {
        id: 20,
        name: "Silver Dew Set",
        category: "Jewellery",
        price: 3200,
        image: "https://images.pexels.com/photos/5380900/pexels-photo-5380900.jpeg?auto=compress&cs=tinysrgb&w=900"
    },
    {
        id: 21,
        name: "The Golden Pendant",
        category: "Jewellery",
        price: 2900,
        image: "https://images.pexels.com/photos/33342839/pexels-photo-33342839.jpeg?auto=compress&cs=tinysrgb&w=900"
    },
    {
        id: 22,
        name: "Diamond Bloom Earrings",
        category: "Jewellery",
        price: 4200,
        image: "https://images.pexels.com/photos/5500446/pexels-photo-5500446.jpeg?auto=compress&cs=tinysrgb&w=900"
    },
    {
        id: 23,
        name: "The Statement Necklace",
        category: "Jewellery",
        price: 4800,
        image: "https://images.pexels.com/photos/7193000/pexels-photo-7193000.jpeg?auto=compress&cs=tinysrgb&w=900"
    },
    {
        id: 24,
        name: "Celestial Studs",
        category: "Jewellery",
        price: 2500,
        image: "https://images.pexels.com/photos/28389454/pexels-photo-28389454.jpeg?auto=compress&cs=tinysrgb&w=900"
    }
];



/* 02. LOCAL STORAGE HELPERS */

function getStoredData(key) {
    try {
        return JSON.parse(localStorage.getItem(key)) || [];
    } catch (error) {
        return [];
    }
}

function saveStoredData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}


/* 03. PRICE FORMAT */

function formatPrice(price) {
    return "Rs. " + Number(price).toLocaleString("en-PK");
}

/* 04. RENDER HOMEPAGE PRODUCTS */

function renderFeaturedProducts() {

    const productGrid = document.getElementById("productGrid");

    if (!productGrid) return;

    const featuredProducts = [
        ...products.filter(product => product.category === "Eastern Wear").slice(0, 2),
        ...products.filter(product => [15, 18].includes(product.id))
    ];

    productGrid.innerHTML = featuredProducts.map(product => `

        <article class="product-card">

            <a href="product.html?id=${product.id}" class="product-card-link">
                <div class="product-image">
                    <img
                        src="${product.image}"
                        alt="${product.name}"
                        loading="lazy"
                    >
                </div>
            </a>

            <div class="product-info">
                <p>${product.category}</p>
                <h3>${product.name}</h3>
                <p class="price">${formatPrice(product.price)}</p>

                <button
                    class="add-to-cart-btn"
                    data-product-id="${product.id}"
                    type="button"
                >
                    Add to Bag
                </button>
            </div>

        </article>

    `).join("");

}

/* 05. CART COUNT */

function updateCartCount() {
    const cartCount = document.getElementById("cartCount");

    if (!cartCount) return;

    const cart = getStoredData("veloraCart");

    const totalItems = cart.reduce((total, item) => {
        return total + Number(item.quantity || 1);
    }, 0);

    cartCount.textContent = totalItems;
}


/* =====================================
   PRODUCT SIZE SYSTEM
===================================== */

function getAvailableSizes(product) {

    if (product.category === "Eastern Wear") {
        return ["XS", "S", "M", "L", "XL"];
    }

    return ["One Size"];
}


function getSelectedProductSize(productId) {

    const detailSize = document.getElementById("productSize");

    if (detailSize) {
        return detailSize.value;
    }

    const cardSize = document.querySelector(
        `.product-size-select[data-product-size="${productId}"]`
    );

    return cardSize ? cardSize.value : "";
}


/* =====================================
   UPDATED ADD TO CART
===================================== */

function addToCart(productId) {

    const product = products.find(
        item => item.id === productId
    );

    if (!product) return false;

    const selectedSize = getSelectedProductSize(productId);

    if (!selectedSize) {
        alert("Please select a size before adding this product to your bag.");
        return false;
    }

    const cart = getStoredData("veloraCart");

    const existingProduct = cart.find(
        item => item.id === productId && item.size === selectedSize
    );

    if (existingProduct) {

        existingProduct.quantity =
            Number(existingProduct.quantity || 1) + 1;

    } else {

        cart.push({
            ...product,
            size: selectedSize,
            quantity: 1
        });

    }

    saveStoredData("veloraCart", cart);

    updateCartCount();

    return true;
}



/* 07. PRODUCT BUTTON EVENTS */

function setupProductButtons() {
    const productGrid = document.getElementById("productGrid");

    if (!productGrid) return;

    productGrid.addEventListener("click", function(event) {
        const button = event.target.closest(".add-to-cart-btn");

        if (!button) return;

        const productId = Number(button.dataset.productId);

        addToCart(productId);

        button.textContent = "Added to Bag";

        setTimeout(() => {
            button.textContent = "Add to Bag"; 
        }, 1200);
    });
}


/* 08. MOBILE NAVIGATION */

function setupMobileMenu() {
    const menuButton = document.getElementById("mobileMenuBtn");

    const navbar =
        document.getElementById("mainNavbar") ||
        document.getElementById("mainNav");

    if (!menuButton || !navbar) return;

    menuButton.addEventListener("click", function() {
        navbar.classList.toggle("open");

        const isOpen = navbar.classList.contains("open");

        menuButton.setAttribute("aria-expanded", String(isOpen));
    });

    navbar.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", function() {
            navbar.classList.remove("open");
            menuButton.setAttribute("aria-expanded", "false");
        });
    });
}


/* 09. NEWSLETTER */

function setupNewsletter() {
    const newsletterForm = document.getElementById("newsletterForm");
    const newsletterMessage = document.getElementById("newsletterMessage");

    if (!newsletterForm || !newsletterMessage) return;

    newsletterForm.addEventListener("submit", function(event) {
        event.preventDefault();

        newsletterMessage.textContent =
            "Thank you for your interest in VELORA.";

        newsletterForm.reset();
    });
}



/* 10. SHOP ALL PAGE */

function setupShopPage() {

    const shopGrid = document.getElementById("shopGrid");

    if (!shopGrid) return;

    const filterButtons = document.querySelectorAll(".filter-btn");
    const sortSelect = document.getElementById("sortProducts");
    const resultCount = document.getElementById("shopResultCount");
    const emptyMessage = document.getElementById("shopEmptyMessage");

    let activeFilter = "All";

    function renderShopProducts() {

        let filteredProducts = [...products];

        if (activeFilter !== "All") {
            filteredProducts = filteredProducts.filter(
                product => product.category === activeFilter
            );
        }

        const sortValue = sortSelect ? sortSelect.value : "";

        if (sortValue === "low-high") {
            filteredProducts.sort((a, b) => a.price - b.price);

        } else if (sortValue === "high-low") {
            filteredProducts.sort((a, b) => b.price - a.price);

        } else if (sortValue === "name") {
            filteredProducts.sort((a, b) =>
                a.name.localeCompare(b.name)
            );
        }

        if (resultCount) {
            resultCount.textContent = `${filteredProducts.length} Products`;
        }

        if (emptyMessage) {
            emptyMessage.hidden = filteredProducts.length !== 0;
        }

        shopGrid.innerHTML = filteredProducts.map(product => `

            <article class="product-card">

                <a href="product.html?id=${product.id}">
                    <div class="product-image">
                        <img
                            src="${product.image}"
                            alt="${product.name}"
                            loading="lazy"
                        >
                    </div>
                </a>

                <div class="product-info">
                    <p>${product.category}</p>
                    <h3>${product.name}</h3>
                    <p class="price">${formatPrice(product.price)}</p>

                    <button
                        class="add-to-cart-btn"
                        type="button"
                        data-product-id="${product.id}"
                    >
                        Add to Bag
                    </button>
                </div>

            </article>

        `).join("");

    }

    filterButtons.forEach(button => {

        button.addEventListener("click", function() {

            activeFilter = button.dataset.filter;

            filterButtons.forEach(item => {
                item.classList.remove("active");
            });

            button.classList.add("active");

            renderShopProducts();

        });

    });

    if (sortSelect) {
        sortSelect.addEventListener("change", renderShopProducts);
    }

    shopGrid.addEventListener("click", function(event) {

        const button = event.target.closest(".add-to-cart-btn");

        if (!button) return;

        const productId = Number(button.dataset.productId);

        addToCart(productId);

        button.textContent = "Added to Bag";

        setTimeout(() => {
            button.textContent = "Add to Bag";
        }, 1200);

    });

    renderShopProducts();

}


/* 11. CLOTHING CATEGORY PAGE */

function setupClothingPage() {
    const clothingGrid = document.getElementById("clothingGrid");

    if (!clothingGrid) return;

    const resultCount = document.getElementById("clothingResultCount");
    const emptyMessage = document.getElementById("clothingEmptyMessage");

    const clothingProducts = products.filter(
        product => product.category === "Eastern Wear"
    );

    if (resultCount) {
        resultCount.textContent = `${clothingProducts.length} Products`;
    }

    if (emptyMessage) {
        emptyMessage.hidden = clothingProducts.length !== 0;
    }
 clothingGrid.innerHTML = clothingProducts.map((product, index) => `
       <article
    class="product-card"
    data-aos="fade-up"
    data-aos-delay="${(index % 4) * 100}"
>
            <a href="product.html?id=${product.id}">
                <div class="product-image">
                    <img
                        src="${product.image}"
                        alt="${product.name}"
                        loading="lazy"
                    >
                </div>
            </a>

            <div class="product-info">
                <p>${product.category}</p>
                <h3>${product.name}</h3>
                <p class="price">${formatPrice(product.price)}</p>

                <button
                    class="add-to-cart-btn"
                    type="button"
                    data-product-id="${product.id}"
                >
                    Add to Bag
                </button>
            </div>

        </article>
    `).join("");
        if (typeof AOS !== "undefined") {
        AOS.refreshHard();
    }

    clothingGrid.addEventListener("click", function(event) {
        const button = event.target.closest(".add-to-cart-btn");

        if (!button) return;

        addToCart(Number(button.dataset.productId));

        button.textContent = "Added to Bag";

        setTimeout(() => {
            button.textContent = "Add to Bag";
        }, 1200);
    });
}

/* 12. JEWELLERY CATEGORY PAGE */

function setupJewelleryPage() {
    const jewelleryGrid = document.getElementById("jewelleryGrid");

    if (!jewelleryGrid) return;

    const resultCount = document.getElementById("jewelleryResultCount");
    const emptyMessage = document.getElementById("jewelleryEmptyMessage");

    const jewelleryProducts = products.filter(
        product => product.category === "Jewellery"
    );

    if (resultCount) {
        resultCount.textContent = `${jewelleryProducts.length} Products`;
    }

    if (emptyMessage) {
        emptyMessage.hidden = jewelleryProducts.length !== 0;
    }

   jewelleryGrid.innerHTML = jewelleryProducts.map((product, index) => `
      <article
    class="product-card"
    data-aos="fade-up"
    data-aos-delay="${(index % 4) * 100}"
>

            <a href="product.html?id=${product.id}">
                <div class="product-image">
                    <img
                        src="${product.image}"
                        alt="${product.name}"
                        loading="lazy"
                    >
                </div>
            </a>

            <div class="product-info">
                <p>${product.category}</p>
                <h3>${product.name}</h3>
                <p class="price">${formatPrice(product.price)}</p>

                <button
                    class="add-to-cart-btn"
                    type="button"
                    data-product-id="${product.id}"
                >
                    Add to Bag
                </button>
            </div>

        </article>
    `).join("");

    jewelleryGrid.addEventListener("click", function(event) {
        const button = event.target.closest(".add-to-cart-btn");

        if (!button) return;

        addToCart(Number(button.dataset.productId));

        button.textContent = "Added to Bag";

        setTimeout(() => {
            button.textContent = "Add to Bag";
        }, 1200);
    });
}

/* 13. PRODUCT DETAILS PAGE */

function setupProductDetails() {
    const productImage = document.getElementById("productDetailImage");

    if (!productImage) return;

    const productName = document.getElementById("productDetailName");
    const productCategory = document.getElementById("productDetailCategory");
    const productPrice = document.getElementById("productDetailPrice");
    const breadcrumbName = document.getElementById("productBreadcrumbName");
    const addButton = document.getElementById("productAddToCart");

    const params = new URLSearchParams(window.location.search);
    const productId = Number(params.get("id"));

    const product = products.find(item => item.id === productId);


    if (!product) {
        productName.textContent = "Product Not Found";
        productCategory.textContent = "";
        productPrice.textContent = "";
        productImage.style.display = "none";
        addButton.disabled = true;
        addButton.textContent = "Unavailable";
        return;
    }

    /* PRODUCT SIZE OPTIONS */

    const sizeSelect = document.getElementById("productSize");

    if (sizeSelect) {

        const availableSizes = getAvailableSizes(product);

        sizeSelect.innerHTML = `
            <option value="">Choose your size</option>
            ${availableSizes.map(size => `
                <option value="${size}">${size}</option>
            `).join("")}
        `;

        if (availableSizes.length === 1) {
            sizeSelect.value = availableSizes[0];
        }
    }


    productImage.src = product.image;
    productImage.alt = product.name;

    productName.textContent = product.name;
    productCategory.textContent = product.category;
    productPrice.textContent = formatPrice(product.price);
    breadcrumbName.textContent = product.name;

    addButton.addEventListener("click", function() {
        addToCart(product.id);

        addButton.textContent = "Added to Bag";

        setTimeout(() => {
            addButton.textContent = "Add to Bag";
        }, 1200);
    });
}

/* 14. SHOPPING CART PAGE */

function setupCartPage() {
    const cartItemsContainer = document.getElementById("cartItems");

    if (!cartItemsContainer) return;

    const cartEmpty = document.getElementById("cartEmpty");
    const cartContent = document.getElementById("cartContent");
    const cartItemCount = document.getElementById("cartItemCount");
    const cartSubtotal = document.getElementById("cartSubtotal");
    const cartDelivery = document.getElementById("cartDelivery");
    const cartTotal = document.getElementById("cartTotal");

    function renderCart() {
        const cart = getStoredData("veloraCart");

        const totalQuantity = cart.reduce(
            (total, item) => total + Number(item.quantity || 1),
            0
        );

        const subtotal = cart.reduce(
            (total, item) =>
                total + Number(item.price) * Number(item.quantity || 1),
            0
        );

        cartEmpty.hidden = cart.length !== 0;
        cartContent.hidden = cart.length === 0;

        if (cart.length === 0) {
    cartItemsContainer.innerHTML = "";
    cartItemCount.textContent = "0 Items";
    cartSubtotal.textContent = formatPrice(0);
    cartTotal.textContent = formatPrice(0);
    cartDelivery.textContent = formatPrice(0);

    updateCartCount();
    return;
}
        cartItemCount.textContent =
            `${totalQuantity} ${totalQuantity === 1 ? "Item" : "Items"}`;

        cartSubtotal.textContent = formatPrice(subtotal);
        cartTotal.textContent = formatPrice(subtotal);
        cartDelivery.textContent = "Calculated at checkout";

        cartItemsContainer.innerHTML = cart.map(item => `
            <article class="cart-item">

                <img
                    src="${item.image}"
                    alt="${item.name}"
                    class="cart-item-image"
                >

                <div class="cart-item-info">
                    <p class="cart-item-category">${item.category}</p>
                    <h3>${item.name}</h3>
                    <p class="cart-item-size">Size: ${item.size || "Not selected"}</p>
                    <p class="cart-item-price">${formatPrice(item.price)}</p>

                    <div class="cart-item-actions">

                        <div class="quantity-control">
                            <button
                                type="button"
                                data-action="decrease"
                                data-product-id="${item.id}"
                                data-product-size="${item.size}"
                                aria-label="Decrease quantity"
                            >−</button>

                            <span>${item.quantity || 1}</span>

                            <button
                                type="button"
                                data-action="increase"
                                data-product-id="${item.id}"
                                 data-product-size="${item.size}"
                                aria-label="Increase quantity"
                            >+</button>
                        </div>

                        <button
                            type="button"
                            class="remove-cart-item"
                        
                     data-action="remove"
                            data-product-id="${item.id}"
                              data-product-size="${item.size}"

                        >
                            Remove
                        </button>

                    </div>
                </div>

                <strong class="cart-item-total">
                    ${formatPrice(Number(item.price) * Number(item.quantity || 1))}
                </strong>

            </article>
        `).join("");

        updateCartCount();
    }

    cartItemsContainer.addEventListener("click", function(event) {
        const button = event.target.closest("[data-action]");

        if (!button) return;

        const productId = Number(button.dataset.productId);
        const action = button.dataset.action;

        const cart = getStoredData("veloraCart");
        const item = cart.find(
    product =>
        product.id === productId &&
        product.size === button.dataset.productSize
);

        if (!item) return;

        if (action === "increase") {
            item.quantity = Number(item.quantity || 1) + 1;
        }

        if (action === "decrease") {
            item.quantity = Math.max(1, Number(item.quantity || 1) - 1);
        }

        if (action === "remove") {
          const updatedCart = cart.filter(
    product =>
        !(product.id === productId &&
          product.size === button.dataset.productSize)
);
            saveStoredData("veloraCart", updatedCart);
            renderCart();
            return;
        }

        saveStoredData("veloraCart", cart);
        renderCart();
    });

    renderCart();
}

/* 15. WISHLIST PAGE */

function setupWishlistPage() {
    const wishlistGrid = document.getElementById("wishlistGrid");

    if (!wishlistGrid) return;

    const wishlistEmpty = document.getElementById("wishlistEmpty");
    const wishlistCount = document.getElementById("wishlistCount");

    function renderWishlist() {
        const wishlist = getStoredData("veloraWishlist");

        wishlistCount.textContent =
            `${wishlist.length} Saved Products`;

        wishlistEmpty.hidden = wishlist.length !== 0;
        wishlistGrid.hidden = wishlist.length === 0;

        wishlistGrid.innerHTML = wishlist.map(product => `
            <article class="product-card">

                <a href="product.html?id=${product.id}">
                    <div class="product-image">
                        <img
                            src="${product.image}"
                            alt="${product.name}"
                            loading="lazy"
                        >
                    </div>
                </a>

                <div class="product-info">
                    <p>${product.category}</p>
                    <h3>${product.name}</h3>
                    <p class="price">${formatPrice(product.price)}</p>

                    <button
                        class="add-to-cart-btn"
                        type="button"
                        data-wishlist-action="cart"
                        data-product-id="${product.id}"
                    >
                        Add to Bag
                    </button>

                    <button
                        class="wishlist-remove-btn"
                        type="button"
                        data-wishlist-action="remove"
                        data-product-id="${product.id}"
                    >
                        Remove from Wishlist
                    </button>
                </div>

            </article>
        `).join("");
    }

    wishlistGrid.addEventListener("click", function(event) {
        const button = event.target.closest("[data-wishlist-action]");

        if (!button) return;

        const productId = Number(button.dataset.productId);
        const action = button.dataset.wishlistAction;

        const wishlist = getStoredData("veloraWishlist");

        if (action === "remove") {
            const updatedWishlist = wishlist.filter(
                product => product.id !== productId
            );

            saveStoredData("veloraWishlist", updatedWishlist);
            renderWishlist();
        }

        if (action === "cart") {
            addToCart(productId);

            button.textContent = "Added to Bag";

            setTimeout(() => {
                button.textContent = "Add to Bag";
            }, 1200);
        }
    });

    renderWishlist();
}


/* 16. ADD PRODUCTS TO WISHLIST */

function setupWishlistButtons() {

    const gridIds = [
        "productGrid",
        "shopGrid",
        "clothingGrid",
        "jewelleryGrid"
    ];

    function addButtonsToGrids() {

        gridIds.forEach(id => {

            const grid = document.getElementById(id);

            if (!grid) return;

            grid.querySelectorAll(".product-card").forEach(card => {

                const cartButton = card.querySelector(".add-to-cart-btn");

                if (!cartButton || card.querySelector(".add-to-wishlist-btn")) {
                    return;
                }

                const productId = Number(cartButton.dataset.productId);

                const wishlist = getStoredData("veloraWishlist");

                const isSaved = wishlist.some(
                    item => item.id === productId
                );

                const button = document.createElement("button");

                button.type = "button";
                button.className = "add-to-wishlist-btn";
                button.dataset.productId = productId;

                button.textContent = isSaved
                    ? "Saved to Wishlist"
                    : "Add to Wishlist";

                card.querySelector(".product-info").appendChild(button);

            });

        });

    }

    addButtonsToGrids();

    gridIds.forEach(id => {

        const grid = document.getElementById(id);

        if (!grid) return;

        const observer = new MutationObserver(addButtonsToGrids);

        observer.observe(grid, {
            childList: true,
            subtree: true
        });

    });

    document.addEventListener("click", function(event) {

        const button = event.target.closest(".add-to-wishlist-btn");

        if (!button) return;

        const productId = Number(button.dataset.productId);

        const product = products.find(item => item.id === productId);

        if (!product) return;

        const wishlist = getStoredData("veloraWishlist");

        if (wishlist.some(item => item.id === productId)) {
            button.textContent = "Saved to Wishlist";
            return;
        }

        wishlist.push(product);

        saveStoredData("veloraWishlist", wishlist);

        button.textContent = "Saved to Wishlist";

    });
}

/* 17. CHECKOUT PAGE */

function setupCheckoutPage() {

    const checkoutForm = document.getElementById("checkoutForm");

    if (!checkoutForm) return;

    const checkoutItems = document.getElementById("checkoutItems");
    const checkoutSubtotal = document.getElementById("checkoutSubtotal");
    const checkoutDelivery = document.getElementById("checkoutDelivery");
    const checkoutTotal = document.getElementById("checkoutTotal");
    const checkoutMessage = document.getElementById("checkoutMessage");

    const cart = getStoredData("veloraCart");

    const subtotal = cart.reduce((total, item) => {
        return total + Number(item.price) * Number(item.quantity || 1);
    }, 0);

    const delivery = subtotal >= 15000 ? 0 : 250;
    const total = subtotal + delivery;

    if (cart.length === 0) {

        checkoutItems.innerHTML = `
            <p class="checkout-empty">
                Your shopping bag is empty.
            </p>
        `;

        checkoutSubtotal.textContent = formatPrice(0);
        checkoutDelivery.textContent = formatPrice(0);
        checkoutTotal.textContent = formatPrice(0);

        checkoutForm.querySelector("button[type='submit']").disabled = true;

        checkoutMessage.textContent =
            "Please add products to your bag before checkout.";

        return;
    }

checkoutItems.innerHTML = cart.map(item => `
    <div class="checkout-product">

        <img src="${item.image}" alt="${item.name}">

        <div class="checkout-product-info">
            <h3>${item.name}</h3>
            <p>Size: ${item.size || "Not selected"}</p>
            <p>Quantity: ${Number(item.quantity || 1)}</p>
        </div>

    </div>
`).join("");


    checkoutSubtotal.textContent = formatPrice(subtotal);

    checkoutDelivery.textContent = delivery === 0
        ? "Complimentary"
        : formatPrice(delivery);

    checkoutTotal.textContent = formatPrice(total);

    checkoutForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const formData = new FormData(checkoutForm);

        const orderNumber =
            "VEL-" + Date.now().toString().slice(-8);

        const order = {
            orderNumber: orderNumber,
            customerName: formData.get("customerName"),
            customerEmail: formData.get("customerEmail"),
            customerPhone: formData.get("customerPhone"),
            customerCity: formData.get("customerCity"),
            customerAddress: formData.get("customerAddress"),
            customerNotes: formData.get("customerNotes"),
            paymentMethod: formData.get("paymentMethod"),
            items: cart,
            subtotal: subtotal,
            delivery: delivery,
            total: total,
            orderDate: new Date().toLocaleDateString()
        };

        saveStoredData("veloraLastOrder", order);

        saveStoredData("veloraCart", []);

        window.location.href = "confirmation.html";

    });

}


/* 18. ORDER CONFIRMATION PAGE */

function setupConfirmationPage() {

    const orderNumber = document.getElementById("confirmationOrderNumber");

    if (!orderNumber) return;

    const order = getStoredData("veloraLastOrder");

    const customerName = document.getElementById("confirmationCustomerName");
    const payment = document.getElementById("confirmationPayment");
    const orderDate = document.getElementById("confirmationDate");
    const itemsContainer = document.getElementById("confirmationItems");
    const subtotal = document.getElementById("confirmationSubtotal");
    const delivery = document.getElementById("confirmationDelivery");
    const total = document.getElementById("confirmationTotal");
    const message = document.querySelector(".confirmation-message");

    if (!order || !order.orderNumber || !Array.isArray(order.items)) {
        orderNumber.textContent = "No recent order";

        message.textContent =
            "No recent demo order was found. Explore our collection to get started.";

        return;
    }

    orderNumber.textContent = order.orderNumber;

    customerName.textContent = order.customerName || "Customer";

    payment.textContent =
        "Payment: " + (order.paymentMethod || "Demo");

    orderDate.textContent = order.orderDate || "";

itemsContainer.innerHTML = order.items.map(item => `
    <div class="confirmation-item">
        <img src="${item.image}" alt="${item.name}">

        <div class="confirmation-item-info">
            <h3>${item.name}</h3>
            <p>Size: ${item.size || "Not selected"}</p>
            <p>Quantity: ${Number(item.quantity || 1)}</p>
        </div>
    </div>
`).join("");


    subtotal.textContent = formatPrice(order.subtotal);
    delivery.textContent = Number(order.delivery) === 0
        ? "Complimentary"
        : formatPrice(order.delivery);

    total.textContent = formatPrice(order.total);
}

/* 19. CONTACT FORM */

function setupContactForm() {

    const contactForm = document.getElementById("contactForm");

    if (!contactForm) return;

    const message = document.getElementById("contactFormMessage");

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        message.textContent =
            "Thank you for contacting VELORA. Your demo inquiry has been submitted.";

        contactForm.reset();

    });
}

/* 20. PRODUCT SEARCH */

function setupSearchPage() {

    const searchInput = document.getElementById("searchInput");

    if (!searchInput) return;

    const searchButton = document.getElementById("searchButton");
    const searchGrid = document.getElementById("searchGrid");
    const searchEmpty = document.getElementById("searchEmpty");
    const resultCount = document.getElementById("searchResultCount");

    function performSearch() {

        const query = searchInput.value.trim().toLowerCase();

        if (!query) {
            searchGrid.innerHTML = "";
            searchGrid.hidden = true;
            searchEmpty.hidden = false;

            searchEmpty.querySelector("h3").textContent =
                "Discover something timeless.";

            searchEmpty.querySelector("p").textContent =
                "Enter a product name or category to begin your search.";

            resultCount.textContent = "Explore our collection";
            return;
        }

        const results = products.filter(product => {

            return (
                product.name.toLowerCase().includes(query) ||
                product.category.toLowerCase().includes(query)
            );

        });

        resultCount.textContent =
            `${results.length} ${results.length === 1 ? "Product Found" : "Products Found"}`;

        if (results.length === 0) {

            searchGrid.innerHTML = "";
            searchGrid.hidden = true;
            searchEmpty.hidden = false;

            searchEmpty.querySelector("h3").textContent =
                "No matching products found.";

            searchEmpty.querySelector("p").textContent =
                "Try another product name or category.";

            return;
        }

        searchEmpty.hidden = true;
        searchGrid.hidden = false;

        searchGrid.innerHTML = results.map(product => {

            const wishlist = getStoredData("veloraWishlist");

            const isSaved = wishlist.some(
                item => item.id === product.id
            );

            return `
                <article class="product-card">

                    <a href="product.html?id=${product.id}">
                        <div class="product-image">
                            <img
                                src="${product.image}"
                                alt="${product.name}"
                                loading="lazy"
                            >
                        </div>
                    </a>

                    <div class="product-info">
                        <p>${product.category}</p>
                        <h3>${product.name}</h3>
                        <p class="price">${formatPrice(product.price)}</p>

                        <button
                            class="add-to-cart-btn"
                            type="button"
                            data-product-id="${product.id}"
                        >
                            Add to Bag
                        </button>

                        <button
                            class="add-to-wishlist-btn"
                            type="button"
                            data-product-id="${product.id}"
                        >
                            ${isSaved ? "Saved to Wishlist" : "Add to Wishlist"}
                        </button>
                    </div>

                </article>
            `;

        }).join("");

    }

    searchButton.addEventListener("click", performSearch);

    searchInput.addEventListener("input", performSearch);

    searchGrid.addEventListener("click", function(event) {

        const button = event.target.closest(".add-to-cart-btn");

        if (!button) return;

        const productId = Number(button.dataset.productId);

        addToCart(productId);

        button.textContent = "Added to Bag";

        setTimeout(() => {
            button.textContent = "Add to Bag";
        }, 1200);

    });

}

/* =====================================
   PRODUCT CARD SIZE SELECTORS
===================================== */

function setupProductSizeSelectors() {

    const gridIds = [
        "productGrid",
        "shopGrid",
        "clothingGrid",
        "jewelleryGrid",
        "wishlistGrid",
        "searchGrid"
    ];

    function addSizeSelectors() {

        gridIds.forEach(id => {

            const grid = document.getElementById(id);

            if (!grid) return;

            grid.querySelectorAll(".product-card").forEach(card => {

                if (card.querySelector(".product-size-select")) return;

                const cartButton = card.querySelector(".add-to-cart-btn");
                const productInfo = card.querySelector(".product-info");

                if (!cartButton || !productInfo) return;

                const productId = Number(cartButton.dataset.productId);

                const product = products.find(
                    item => item.id === productId
                );

                if (!product) return;

                const sizes = getAvailableSizes(product);

                const select = document.createElement("select");

                select.className = "product-size-select";
                select.dataset.productSize = productId;
                select.setAttribute("aria-label", "Select product size");

                select.innerHTML = `
                    <option value="">Select Size</option>
                    ${sizes.map(size => `
                        <option value="${size}">${size}</option>
                    `).join("")}
                `;

                if (sizes.length === 1) {
                    select.value = sizes[0];
                }

                productInfo.insertBefore(select, cartButton);

            });

        });

    }

    addSizeSelectors();

    gridIds.forEach(id => {

        const grid = document.getElementById(id);

        if (!grid) return;

        const observer = new MutationObserver(addSizeSelectors);

        observer.observe(grid, {
            childList: true,
            subtree: true
        });

    });

}


/* 17. INITIALIZE WEBSITE */

document.addEventListener("DOMContentLoaded", function() {

    renderFeaturedProducts();
    updateCartCount();

    setupProductButtons();
    setupMobileMenu();
    setupNewsletter();

    setupShopPage();
    setupClothingPage();
    setupJewelleryPage();

    setupProductDetails();
    setupCartPage();

    setupWishlistPage();
    setupWishlistButtons();
    setupProductSizeSelectors();
setupCheckoutPage();
setupConfirmationPage();
setupContactForm();
setupSearchPage();
});

/* =========================================
   VELORA - GLOBAL PREMIUM ANIMATION SYSTEM
   HOME + CLOTHING + SHOP + JEWELLERY
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    if (typeof gsap === "undefined") {
        console.warn("VELORA: GSAP library not loaded.");
        return;
    }

    // Respect reduced-motion settings
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    /* =====================================
    
/* =====================================
   VELORA - CINEMATIC HERO ANIMATION
===================================== */

const hero = document.querySelector(".hero");

if (hero) {

    const heroImage = hero.querySelector(".hero-image img");
    const heroText = hero.querySelectorAll(".hero-content > *");

    const heroTimeline = gsap.timeline({
        defaults: {
            ease: "power3.out"
        }
    });

    // 1. Cinematic image entrance
    if (heroImage) {

        gsap.set(heroImage, {
            scale: 1.12
        });

        heroTimeline.to(heroImage, {
            scale: 1,
            duration: 2,
            ease: "power2.out",
            clearProps: "transform"
        });

    }

    // 2. Elegant text reveal
    if (heroText.length) {

        heroTimeline.fromTo(
            heroText,
            {
                autoAlpha: 0,
                y: 40
            },
            {
                autoAlpha: 1,
                y: 0,
                duration: 1,
                stagger: 0.18,
                ease: "power3.out",
                clearProps: "opacity,visibility,transform"
            },
            "-=1.2"
        );

    }

    // 3. Subtle image movement after entrance
    if (heroImage) {

        gsap.to(heroImage, {
            scale: 1.035,
            duration: 7,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
            delay: 2
        });

    }

}


    /* =====================================
       2. ALL FOUR PAGES - PRODUCT ANIMATION
    ===================================== */

    const gridSelectors = [
        "#productGrid",
        "#clothingGrid",
        "#shopGrid",
        "#jewelleryGrid"
    ];

    const allProductCards = [];

    gridSelectors.forEach(selector => {

        const grid = document.querySelector(selector);

        if (!grid) return;

        const cards = grid.querySelectorAll(".product-card");

        cards.forEach(card => {

            // Prevent conflict with AOS on product cards
            card.removeAttribute("data-aos");
            card.removeAttribute("data-aos-delay");
            card.classList.remove("aos-init", "aos-animate");

            allProductCards.push(card);

        });

    });

    /* =====================================
       3. STAGGERED SCROLL REVEAL
    ===================================== */

    if (!("IntersectionObserver" in window)) {
        return;
    }

    const productObserver = new IntersectionObserver(
        function (entries, observer) {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                const card = entry.target;

                observer.unobserve(card);

                const siblings = Array.from(
                    card.parentElement.querySelectorAll(
                        ":scope > .product-card"
                    )
                );

                const cardIndex = siblings.indexOf(card);

                gsap.fromTo(
                    card,
                    {
                        autoAlpha: 0,
                        y: 45,
                        scale: 0.97
                    },
                    {
                        autoAlpha: 1,
                        y: 0,
                        scale: 1,
                        duration: 0.9,
                        delay: (cardIndex % 4) * 0.14,
                        ease: "power3.out",
                        clearProps: "opacity,visibility,transform"
                    }
                );

            });

        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -30px 0px"
        }
    );

    allProductCards.forEach(card => {
        productObserver.observe(card);
    });

});

/* =====================================
   VELORA - GLOBAL AOS ANIMATIONS
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    if (typeof AOS !== "undefined") {

        document.querySelectorAll(
            ".collection-card, .category-card, .section-heading"
        ).forEach(element => {
            element.setAttribute("data-aos", "fade-up");
        });

        AOS.init({
            duration: 900,
            once: true,
            offset: 100,
            easing: "ease-out-cubic"
        });

    }

});