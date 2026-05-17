let cart = [];
let total = 0;
let loggedInUser = null;
let orders = [];

window.addEventListener("DOMContentLoaded", () => {

const loginModal = document.getElementById("loginModal");
const loginBtn = document.getElementById("loginBtn");
const closeModal = document.getElementById("closeModal");
const toggleAccount = document.getElementById("toggleAccount");

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const title = document.getElementById("form-title");

loginBtn.addEventListener("click", (e) => {
e.preventDefault();
loginModal.style.display = "flex";
});

closeModal.addEventListener("click", () => {
loginModal.style.display = "none";
});

/* TOGGLE LOGIN REGISTER */

toggleAccount.addEventListener("click", (e) => {
e.preventDefault();

if(registerForm.style.display === "none"){

registerForm.style.display = "block";
loginForm.style.display = "none";

title.innerText = "Create Account";
toggleAccount.innerText = "Back To Login";

}else{

registerForm.style.display = "none";
loginForm.style.display = "block";

title.innerText = "Login";
toggleAccount.innerText = "Create New Account";

}

});

/* REGISTER */

registerForm.addEventListener("submit", (e)=>{

e.preventDefault();

const name = document.getElementById("registerName").value;
const email = document.getElementById("registerEmail").value;
const password = document.getElementById("registerPassword").value;

const user = {
name,
email,
password
};

localStorage.setItem(email, JSON.stringify(user));

alert("Account Created Successfully!");

registerForm.reset();

});

/* LOGIN */

loginForm.addEventListener("submit", (e)=>{

e.preventDefault();

const email = document.getElementById("loginEmail").value;
const password = document.getElementById("loginPassword").value;

const user = JSON.parse(localStorage.getItem(email));

if(user && user.password === password){

loggedInUser = user;

alert("Login Successful!");

loginModal.style.display = "none";

document.getElementById("loginBtn").innerText = user.name;

}else{

alert("Invalid Email or Password");

}

});

});

/* ADD TO CART */

function addToCart(name, price){

cart.push({name, price});

updateUI();

}

/* UPDATE CART UI */

function updateUI(){

const container = document.getElementById("cart-items");
const totalDisplay = document.getElementById("grand-total");
const cartBtn = document.querySelector(".cart-btn");

container.innerHTML = "";

total = 0;

cart.forEach((item, index)=>{

total += item.price;

const div = document.createElement("div");

div.className = "cart-item";

div.innerHTML = `
<span>${item.name}</span>

<span>
₹${item.price}

<button onclick="removeItem(${index})">
❌
</button>

</span>
`;

container.appendChild(div);

});

if(cart.length === 0){

container.innerHTML = "<p>Cart is empty</p>";

}

totalDisplay.innerText = `₹${total}`;

cartBtn.innerText = `🛒 Cart (${cart.length})`;

}

/* REMOVE ITEM */

function removeItem(index){

cart.splice(index,1);

updateUI();

}

/* SHOW PAYMENT SECTION */

function showPaymentSection(){

const paymentMethod = document.getElementById("paymentMethod").value;

const upiSection = document.getElementById("upiSection");
const cardSection = document.getElementById("cardSection");

if(paymentMethod === "UPI"){

upiSection.style.display = "block";
cardSection.style.display = "none";

}else if(paymentMethod === "Card"){

upiSection.style.display = "none";
cardSection.style.display = "block";

}else{

upiSection.style.display = "none";
cardSection.style.display = "none";

}

}

/* CHECKOUT */

function checkout(){

if(!loggedInUser){

alert("Please login before placing order!");

return;

}

if(cart.length === 0){

alert("Cart is empty!");

return;

}

const address = document.getElementById("deliveryAddress").value;
const payment = document.getElementById("paymentMethod").value;

if(address.trim() === ""){

alert("Please enter delivery address");

return;

}

const order = {

customer: loggedInUser.name,

items: [...cart],

total,

payment,

status: "Waiting For Restaurant Approval"

};

orders.push(order);

updateTracking(order.status);

showAdminOrders();

alert("Order Sent To Restaurant For Approval!");

cart = [];

updateUI();

}

/* TRACK ORDER */

function updateTracking(status){

document.getElementById("trackingStatus").innerHTML =
`Current Status: <b>${status}</b>`;

}

/* SHOW ADMIN ORDERS */

function showAdminOrders(){

const adminBox = document.getElementById("adminOrders");

adminBox.innerHTML = "";

orders.forEach((order, index)=>{

const div = document.createElement("div");

div.className = "payment-box";

let itemsHTML = "";

order.items.forEach(item => {

itemsHTML += `<p>${item.name} - ₹${item.price}</p>`;

});

div.innerHTML = `

<h3>${order.customer}</h3>

${itemsHTML}

<p><b>Total:</b> ₹${order.total}</p>

<p><b>Payment:</b> ${order.payment}</p>

<p><b>Status:</b> ${order.status}</p>

<button onclick="acceptOrder(${index})">
Accept Order
</button>

`;

adminBox.appendChild(div);

});

}

/* ACCEPT ORDER */

function acceptOrder(index){

orders[index].status =
"Order Confirmed & Preparing Food";

updateTracking(orders[index].status);

showAdminOrders();

alert("Order Accepted Successfully!");

}