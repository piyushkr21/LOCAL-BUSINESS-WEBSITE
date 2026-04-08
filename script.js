let user = null;
let cart = {}; // 🔥 object-based cart
let quantities = {};

// ================= LOGIN =================
function loginUser(){
    let name = prompt("Enter your name:");
    if(name){
        user = name;
        document.getElementById("userArea").innerHTML = `👤 ${user}`;
    }
}

// ================= SIGNUP =================
function openModal(){
    document.getElementById("signupModal").style.display = "flex";
}
function closeModal(){
    document.getElementById("signupModal").style.display = "none";
}
function confirmSignup(){
    let name = document.getElementById("name").value;
    if(name==="") return alert("Enter name");

    user = name;
    document.getElementById("userArea").innerHTML = `👤 ${user}`;
    closeModal();
}

// ================= MENU =================
function openMenu(){
    document.getElementById("menuModal").style.display = "block";
    loadMenu();
}
function closeMenu(){
    document.getElementById("menuModal").style.display = "none";
}

// ================= ITEMS =================
const items = [
{name:"Burger",price:120,img:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd"},
{name:"Pizza",price:200,img:"https://images.unsplash.com/photo-1548365328-9f547fb0953d"},
{name:"Fries",price:90,img:"https://images.unsplash.com/photo-1541592106381-b31e9677c0e5"},
{name:"Sandwich",price:110,img:"https://images.unsplash.com/photo-1550317138-10000687a72b"},
{name:"Hot Dog",price:100,img:"https://images.unsplash.com/photo-1550547660-d9450f859349"},
{name:"Noodles",price:130,img:"https://images.unsplash.com/photo-1585032226651-759b368d7246"},
{name:"Pasta",price:150,img:"https://images.unsplash.com/photo-1525755662778-989d0524087e"},
{name:"Tacos",price:140,img:"https://images.unsplash.com/photo-1551504734-5ee1c4a1479b"},
{name:"Donut",price:60,img:"https://images.unsplash.com/photo-1551024601-bec78aea704b"},
{name:"Ice Cream",price:80,img:"https://images.unsplash.com/photo-1497032628192-86f99bcd76bc"}
];

// ================= LOAD MENU =================
function loadMenu(){
    let grid = document.getElementById("menuGrid");
    grid.innerHTML="";

    items.forEach((item,i)=>{
        if(!quantities[i]) quantities[i]=0;

        grid.innerHTML+=`
        <div class="menu-card">
            <img src="${item.img}">
            <div class="price">₹${item.price}</div>

            <div class="qty">
                <button onclick="dec(${i})">-</button>
                <span id="q${i}">${quantities[i]}</span>
                <button onclick="inc(${i})">+</button>
            </div>

            <h3>${item.name}</h3>
        </div>`;
    });
}

// ================= ADD ITEM =================
function inc(i){
    quantities[i]++;
    document.getElementById("q"+i).innerText = quantities[i];

    let item = items[i];

    if(cart[item.name]){
        cart[item.name].qty++;
    } else {
        cart[item.name] = { ...item, qty:1 };
    }

    updateCart();
    showCart();
}

// ================= REMOVE ITEM =================
function dec(i){
    if(quantities[i] > 0){
        quantities[i]--;
        document.getElementById("q"+i).innerText = quantities[i];

        let item = items[i];

        if(cart[item.name]){
            cart[item.name].qty--;

            if(cart[item.name].qty === 0){
                delete cart[item.name];
            }
        }

        updateCart();
        showCart();
    }
}

// ================= CART COUNT =================
function updateCart(){
    let totalItems = 0;

    for(let key in cart){
        totalItems += cart[key].qty;
    }

    let count = document.getElementById("cartCount");
    if(count){
        count.innerText = totalItems;
    }
}

// ================= OPEN CART =================
function openCart(){
    document.getElementById("cartSidebar").classList.add("active");
    showCart();
}

// ================= CLOSE CART =================
function closeCart(){
    document.getElementById("cartSidebar").classList.remove("active");
}

// ================= SHOW CART =================
function showCart(){
    let list = document.getElementById("cartList");
    let total = 0;

    list.innerHTML = "";

    for(let key in cart){
        let item = cart[key];

        list.innerHTML += `
        <li style="margin:10px 0;">
            <strong>${item.name}</strong><br>
            ₹${item.price} × ${item.qty}
            <div>
                <button onclick="addFromCart('${item.name}')">+</button>
                <button onclick="removeFromCart('${item.name}')">-</button>
                <button onclick="deleteItem('${item.name}')">❌</button>
            </div>
        </li>
        `;

        total += item.price * item.qty;
    }

    document.getElementById("cartTotal").innerText = "Total: ₹" + total;
}

// ================= CART CONTROLS =================
function addFromCart(name){
    cart[name].qty++;

    let index = items.findIndex(i => i.name === name);
    quantities[index]++;

    document.getElementById("q"+index).innerText = quantities[index];

    updateCart();
    showCart();
}

function removeFromCart(name){
    if(cart[name]){
        cart[name].qty--;

        let index = items.findIndex(i => i.name === name);
        quantities[index]--;

        document.getElementById("q"+index).innerText = quantities[index];

        if(cart[name].qty === 0){
            delete cart[name];
        }

        updateCart();
        showCart();
    }
}

function deleteItem(name){
    let index = items.findIndex(i => i.name === name);

    quantities[index] = 0;
    document.getElementById("q"+index).innerText = 0;

    delete cart[name];

    updateCart();
    showCart();
}

// ================= PLACE ORDER =================
function placeOrder(){
    if(Object.keys(cart).length === 0){
        alert("Cart is empty!");
        return;
    }

    alert("Order placed successfully 🎉");

    cart = {};
    quantities = {};

    updateCart();
    showCart();
    closeCart();
}

// ================= CONTACT =================
function openContact(){
    document.getElementById("contactModal").style.display="flex";
}
function closeContact(){
    document.getElementById("contactModal").style.display="none";
}
function openPayment(){
    if(Object.keys(cart).length === 0){
        alert("Cart is empty!");
        return;
    }

    document.getElementById("paymentModal").style.display = "flex";
}
function closePayment(){
    document.getElementById("paymentModal").style.display = "none";
}
function confirmPayment(){
    let method = document.querySelector('input[name="pay"]:checked');

    if(!method){
        alert("Select payment method!");
        return;
    }

    closePayment();
    generateBill(method.value);
}
function generateBill(paymentType){
    let billDiv = document.getElementById("billItems");
    let total = 0;

    billDiv.innerHTML = "";

    for(let key in cart){
        let item = cart[key];

        billDiv.innerHTML += `
            <p>${item.name} × ${item.qty} = ₹${item.price * item.qty}</p>
        `;

        total += item.price * item.qty;
    }

    document.getElementById("billTotal").innerText = "Total: ₹" + total;
    document.getElementById("paymentMethod").innerText = "Payment: " + paymentType;

    document.getElementById("billModal").style.display = "flex";

    // clear cart after order
    cart = {};
    quantities = {};
    updateCart();
}
function closeBill(){
    document.getElementById("billModal").style.display = "none";
}