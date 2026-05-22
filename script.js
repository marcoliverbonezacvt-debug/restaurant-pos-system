let cart = [];
let total = 0;

function addToCart(name, price){

    cart.push({
        name:name,
        price:price
    });

    total += price;

    displayCart();
}

function displayCart(){

    const cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    cart.forEach((item)=>{

        cartItems.innerHTML += `
            <div class="cart-item">
                ${item.name} - ₱${item.price}
            </div>
        `;
    });

    document.getElementById("total").innerText = total;
}

function checkout(){

    alert("Order Successful!");

    cart = [];
    total = 0;

    displayCart();
}

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("keyup", function(){

    let filter = searchInput.value.toLowerCase();

    let items = document.querySelectorAll(".menu-item");

    items.forEach((item)=>{

        let text = item.innerText.toLowerCase();

        if(text.includes(filter)){
            item.style.display = "";
        }
        else{
            item.style.display = "none";
        }

    });

});