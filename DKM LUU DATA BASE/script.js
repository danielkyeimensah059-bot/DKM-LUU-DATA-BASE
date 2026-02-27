const productContainer = document.getElementById("products");
const modal = document.getElementById("orderModal");

const products = [
    { name: "Bread", image: "bread.jpg" },
    { name: "Meat Pie", image: "meatpie.jpg" },
    { name: "Birthday Cake", image: "birthday.jpg" },
    { name: "Chips", image: "chips.jpg" },
    { name: "Buns", image: "buns.jpg" }
];

products.forEach(product => {
    const item = document.createElement("div");
    item.classList.add("item");

    item.innerHTML = `
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <button onclick="openModal('${product.name}')" class="order-btn">
            Order Now
        </button>
    `;

    productContainer.appendChild(item);
});

function openModal(productName) {
    document.getElementById("productName").value = productName;
    modal.style.display = "block";
}

function closeModal() {
    modal.style.display = "none";
}

function sendOrder() {
    const product = document.getElementById("productName").value;
    const name = document.getElementById("customerName").value;
    const phone = document.getElementById("customerPhone").value;
    const quantity = document.getElementById("quantity").value;
    const type = document.getElementById("orderType").value;
    const notes = document.getElementById("notes").value;

    if (!name || !phone || !quantity) {
        alert("Please fill in all required fields");
        return;
    }

    const message =
        `🛒 NEW ORDER%0A` +
        `Bakery: MAMA LUU BAKERY SERVICE%0A` +
        `Product: ${product}%0A` +
        `Quantity: ${quantity}%0A` +
        `Order Type: ${type}%0A` +
        `Customer Name: ${name}%0A` +
        `Customer Phone: ${phone}%0A` +
        `Notes: ${notes}`;

    window.open(`https://wa.me/233543210259?text=${message}`, "_blank");
    closeModal();
}

window.onclick = function(event) {
    if (event.target === modal) {
        closeModal();
    }
};