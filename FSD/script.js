let order = JSON.parse(localStorage.getItem("order")) || [];

function addToOrder(name, price) {
    order.push({ name, price });
    localStorage.setItem("order", JSON.stringify(order));
    alert(name + " added!");
}

function loadOrder() {
    let list = document.getElementById("orderList");
    let total = 0;

    if (list) {
        list.innerHTML = "";
        order.forEach(item => {
            let li = document.createElement("li");
            li.textContent = item.name + " - ₹" + item.price;
            list.appendChild(li);
            total += item.price;
        });

        document.getElementById("total").textContent = total;
    }
}

function placeOrder() {
    alert("Order placed successfully!");
    localStorage.removeItem("order");
    location.reload();
}

window.onload = loadOrder;