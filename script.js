const menu = document.getElementById("Menu");
const cartBtn = document.getElementById("cart-btn");
const cartModal = document.getElementById("cart-modal");
const cartItemsContainer = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const checkoutBtn = document.getElementById("checkout-btn");
const closeModalBtn = document.getElementById("close-modal-btn");
const cartCounter = document.getElementById("cart-count");
const addressInput = document.getElementById("address");
const addressWarn = document.getElementById("address-warn");

let cart = [];

// Abrir modal
cartBtn.addEventListener("click", function () {
    updateCartModal();
    cartModal.style.display = "flex";
});

// Fechar modal clicando fora
cartModal.addEventListener("click", function (event) {
    if (event.target === cartModal) {
        cartModal.style.display = "none";
    }
});

// Fechar modal no botão Fechar
closeModalBtn.addEventListener("click", function () {
    cartModal.style.display = "none";
});

// Adicionar item ao carrinho
menu.addEventListener("click", function (event) {
    const parentButton = event.target.closest(".add-to-cart-btn");

    if (parentButton) {
        const name = parentButton.getAttribute("data-name");
        const price = parseFloat(parentButton.getAttribute("data-price"));
        addToCart(name, price);
    }
});

function addToCart(name, price) {
    const existingItem = cart.find((item) => item.name === name);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name,
            price,
            quantity: 1,
        });
    }

    updateCartModal();
}

// Atualiza itens, total e contador do rodapé
function updateCartModal() {
    cartItemsContainer.innerHTML = "";
    let total = 0;

    cart.forEach((item) => {
        const cartItemElement = document.createElement("div");
        cartItemElement.classList.add("flex", "justify-between", "mb-3", "flex-col", "border-b", "pb-2");

        cartItemElement.innerHTML = `
            <div class="flex items-center justify-between">
                <div>
                    <p class="font-bold">${item.name}</p>
                    <p class="text-sm text-zinc-600">Qtd: ${item.quantity}</p>
                    <p class="font-medium mt-1">R$ ${item.price.toFixed(2)}</p>
                </div>

                <button class="remove-from-cart-btn text-red-600 font-medium cursor-pointer" data-name="${item.name}">
                    Remover
                </button>
            </div>
        `;

        total += item.price * item.quantity;
        cartItemsContainer.appendChild(cartItemElement);
    });

    cartTotal.textContent = total.toFixed(2);
    cartCounter.textContent = cart.reduce((acc, item) => acc + item.quantity, 0);
}

// Remover item do carrinho
cartItemsContainer.addEventListener("click", function (event) {
    if (event.target.classList.contains("remove-from-cart-btn")) {
        const name = event.target.getAttribute("data-name");
        removeItemCart(name);
    }
});

function removeItemCart(name) {
    const index = cart.findIndex((item) => item.name === name);

    if (index !== -1) {
        const item = cart[index];

        if (item.quantity > 1) {
            item.quantity -= 1;
        } else {
            cart.splice(index, 1);
        }

        updateCartModal();
    }
}

// Esconde aviso ao digitar o endereço
addressInput.addEventListener("input", function (event) {
    if (event.target.value.trim() !== "") {
        addressInput.classList.remove("border-red-500");
        addressWarn.classList.add("hidden");
    }
});

// Finalizar pedido
checkoutBtn.addEventListener("click", function () {
    if (cart.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    if (addressInput.value.trim() === "") {
        addressWarn.classList.remove("hidden");
        addressInput.classList.add("border-red-500");
        addressInput.focus();
        return;
    }

    const cartItemsText = cart
        .map((item) => `- ${item.name} (${item.quantity}x) - R$ ${(item.price * item.quantity).toFixed(2)}`)
        .join("\n");

    const totalValue = cart.reduce((acc, item) => acc + item.price * item.quantity, 0).toFixed(2);
    const message = encodeURIComponent(
        `Olá! Gostaria de fazer um pedido no *Dev Burguer*:\n\n${cartItemsText}\n\n*Total:* R$ ${totalValue}\n*Endereço:* ${addressInput.value}`
    );

    const phone = "5511999999999";
    window.open(`https://wa.me/${phone}?text=${message}`, "_blank");

    cart = [];
    addressInput.value = "";
    updateCartModal();
    cartModal.style.display = "none";
});