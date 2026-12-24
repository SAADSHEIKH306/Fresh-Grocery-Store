alert("Welcome to Fresh Grocery Store");
// Show Current Date
document.getElementById("date").innerText =
    new Date().toLocaleDateString();

// Store Grand Total
let total = 0;

// Add Product Function
function addProduct() {

    let product = document.getElementById("product").value;
    let quantity = Number(document.getElementById("quantity").value);
    let price = Number(document.getElementById("price").value);

    if (product === "" || quantity <= 0 || price <= 0) {
        alert("Please enter correct product details!");
        return;
    }

    let productTotal = quantity * price;

    let table = document.getElementById("billItems");

    let row = table.insertRow();

    row.insertCell(0).innerText = product;
    row.insertCell(1).innerText = quantity;
    row.insertCell(2).innerText = price;
    row.insertCell(3).innerText = productTotal;

    total = total + productTotal;

    document.getElementById("grandTotal").innerText = total;

    // Clear Inputs
    document.getElementById("product").value = "";
    document.getElementById("quantity").value = "";
    document.getElementById("price").value = "";
}

// Generate Bill Function
function generateBill() {

    let customer = document.getElementById("customer").value;

    if (customer === "") {
        alert("Please enter customer name!");
        return;
    }

    if (total === 0) {
        alert("Please add grocery products first!");
        return;
    }

    document.getElementById("customerName").innerText = customer;

    alert("Your Grocery Bill is Generated Successfully!");
}

// Clear Bill Function
function clearBill() {

    document.getElementById("billItems").innerHTML = "";

    total = 0;

    document.getElementById("grandTotal").innerText = total;

    document.getElementById("customer").value = "";

    document.getElementById("customerName").innerText = "Guest";

    alert("Bill Cleared Successfully!");
}