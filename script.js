let cart = JSON.parse(localStorage.getItem("CartifyCartArrKey"));

function mycart() {
    let htmlgenerate = "";
    for (i = 0; i < cart.length; i++) {
        let cartlist = cart[i];
        let name = cartlist.name;
        let price = cartlist.price;
        let innerhtml = `<div>${name}<span>$${price}</span></div><button class="remove-btn" onclick="removefromcart(${i})">Remove From Cart</button>`;
        htmlgenerate += innerhtml;
        localStorage.setItem("CartifyCartArrKey", JSON.stringify(cart));
    }
    document.querySelector(".my-cart").innerHTML = htmlgenerate;
}
mycart();

function removefromcart(index) {
    cart.splice(index, 1);
    localStorage.setItem("CartifyCartArrKey", JSON.stringify(cart));
    mycart();
}

function clearcart() {
    localStorage.clear("CartifyCartArrKey");
    cart = [];
    mycart();
}