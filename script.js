let cart = JSON.parse(localStorage.getItem("timezoneCart")) || [];

function addToCart(name, price) {
    cart.push({
        name: name,
        price: price
    });

    updateCart();
}

function updateCart() {
    let items = document.getElementById("cart-items");
    let total = 0;

    items.innerHTML = "";

    document.getElementById("cart-count").textContent = cart.length;

    if (cart.length === 0) {
        items.innerHTML = "<p>Ваш кошик порожній</p>";
    }

    cart.forEach(function(product, index) {
        total += product.price;

        items.innerHTML += `
            <div class="cart-item">
                <div>
                    <h4>${product.name}</h4>
                    <p>${product.price.toLocaleString("uk-UA")} грн</p>
                </div>

                <button class="remove-button"
                    onclick="removeItem(${index})">
                    Видалити
                </button>
            </div>
        `;
    });

    document.getElementById("cart-total").textContent =
        total.toLocaleString("uk-UA");

    localStorage.setItem("timezoneCart", JSON.stringify(cart));
}

function openCart() {
    document.getElementById("cart-window").style.display = "flex";
    updateCart();
}

function closeCart() {
    document.getElementById("cart-window").style.display = "none";
}

function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

function orderCart() {
    if (cart.length === 0) {
        alert("Ваш кошик порожній!");
        return;
    }

    alert("Дякуємо за замовлення! Це демонстраційне замовлення.");

    cart = [];
    updateCart();
    closeCart();
}

updateCart();