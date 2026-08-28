const cardContainer = document.getElementById("card-container");
const category = document.querySelectorAll(".categories button");
let products = JSON.parse(localStorage.getItem("products")) || [];
function getDaysLeft(expiry) {
    if (!expiry) {
        return null;
    }
    const today = new Date();
    const expiryDate = new Date(expiry);
    if (isNaN(expiryDate.getTime())) {
        return null;
    }
    today.setHours(0, 0, 0, 0);
    expiryDate.setHours(0, 0, 0, 0);
    const difference = expiryDate - today;
    return Math.ceil(difference / (1000 * 60 * 60 * 24));
}
function displayCards(productList) {
    cardContainer.innerHTML = "";
    if (productList.length === 0) {
        cardContainer.innerHTML = `<p class="no-products">No products found.</p>`;
        return;
    }
    productList.forEach(product => {
          const daysLeft = getDaysLeft(product.expiry);
          const card = document.createElement("div");
        card.classList.add("card");
        if (daysLeft !== null && daysLeft <= 2) {
            card.classList.add("expiring");
        }
        let daysText = "";
        if (daysLeft === null) {
            daysText = "No expiry";
        }
        else if (daysLeft < 0) {
            daysText = "Expired";
        }
        else if (daysLeft === 0) {
            daysText = "Today";
        } else if (daysLeft === 1) {
            daysText = "1 day";
        } else {
            daysText = `${daysLeft} days`;
        }
        card.innerHTML = `<img src="${product.image}" alt="${product.name}">
        <h4>${product.name}</h4>
        <p class="quantity">Quantity: ${product.quantity}</p>
        <div class="cardinfo"><span class="days">${daysText}</span>
        <span class="type ${product.type.toLowerCase()}">${product.type}</span>
        </div><button class="use-btn">Use Product</button>`;
        const useButton =card.querySelector(".use-btn");
        useButton.addEventListener("click", () => {
            useProduct(product.id);
        });
        cardContainer.appendChild(card);
    });
}
function useProduct(id) {
    console.log("Clicked product ID:", id);
    const productIndex = products.findIndex(product => {
        return Number(product.id) === Number(id);
    });
    if (productIndex === -1) {
        console.log("Product not found");
        return;
    }
  const product = products[productIndex];
  const currentQuantity = Number(product.quantity);
  const confirmUse = confirm(`Are you sure you want to use 1 ${product.name}?\n\n` +`Current quantity: ${currentQuantity}`);
    if (!confirmUse) {
        return;
    }
    products[productIndex].quantity = Number(products[productIndex].quantity) - 1;
    console.log("New quantity:",products[productIndex].quantity);
    if (products[productIndex].quantity <= 0) {
        products.splice(productIndex, 1);
    }
    localStorage.setItem("products",JSON.stringify(products));
    displayCards(products);
}
displayCards(products);
category.forEach(button => {
    button.addEventListener("click", () => {
        category.forEach(btn => {
            btn.classList.remove("active");
        });
        button.classList.add("active");
        const selectedType = button.dataset.type;
        if (selectedType === "All") {
            displayCards(products);
        }
        else if (selectedType === "Mine") {
            displayCards(products);
        }
        else if (selectedType === "Expiring") {
            const expiringProducts =
                products.filter(product => {
                    const daysLeft = getDaysLeft(product.expiry);
                    return (daysLeft !== null && daysLeft <= 7);
                });
            displayCards(expiringProducts);
        }
        else {
            const filteredProducts =
                products.filter(product => {
                    return (product.type === selectedType);
                });
            displayCards(filteredProducts);
        }
    });
});
