/* NOTPROVIDED CD ORDER CALCULATOR */

const albumInput = document.getElementById("album");
const quantityInput = document.getElementById("quantity");
const deliveryInput = document.getElementById("delivery");
const calculateButton = document.getElementById("calculate");
const results = document.getElementById("results");

/* Calculate the total cost */

function calculateTotal(quantity, price, shipping) {
    return quantity * price + shipping;
}

/* Display an error message */

function showError(message) {
    const error = document.createElement("p");

    error.textContent = message;
    error.classList.add("error-message");

    results.appendChild(error);
    quantityInput.classList.add("invalid");
}

/* Build the order summary */

function calculateOrder() {
    const album = albumInput.value;
    const quantity = Number(quantityInput.value);
    const delivery = deliveryInput.value;
    const price = 15;

    let albumName;
    let shipping;

    results.textContent = "";
    quantityInput.classList.remove("invalid");

    /* Check for invalid input */

    if (quantityInput.value === "" ||
        isNaN(quantity) ||
        quantity <= 0 ||
        quantity > 100 ||
        !Number.isInteger(quantity)) {

        showError("Please enter a whole number between 1 and 100.");
        return;

    } else {

        /* Determine the selected album */

        if (album === "silhouette") {
            albumName = "Silhouette";
        } else {
            albumName = "Changes";
        }

        /* Determine shipping cost */

        if (delivery === "shipping") {
            shipping = 5;
        } else {
            shipping = 0;
        }

        const heading = document.createElement("h3");
        heading.textContent = "YOUR ORDER";
        results.appendChild(heading);

        const orderList = document.createElement("ul");

        /* List each CD in the order */

        for (let i = 1; i <= quantity; i++) {
            const item = document.createElement("li");

            item.textContent =
                "CD " + i + ": " + albumName + " - $15.00";

            orderList.appendChild(item);
        }

        results.appendChild(orderList);

        /* Display subtotal */

        const subtotal = document.createElement("p");

        subtotal.textContent =
            "Subtotal: $" + (quantity * price).toFixed(2);

        results.appendChild(subtotal);

        /* Display shipping */

        const shippingCost = document.createElement("p");

        shippingCost.textContent =
            "Shipping: $" + shipping.toFixed(2);

        results.appendChild(shippingCost);

        /* Display final total */

        const total = document.createElement("p");

        total.textContent =
            "Order Total: $" +
            calculateTotal(quantity, price, shipping).toFixed(2);

        total.classList.add("order-total");

        results.appendChild(total);
    }
}

/* Run the calculator when the button is clicked */

calculateButton.addEventListener("click", calculateOrder);
