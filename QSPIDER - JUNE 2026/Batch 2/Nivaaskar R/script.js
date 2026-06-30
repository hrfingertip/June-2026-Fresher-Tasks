const productBody = document.getElementById("productBody");
const cartBody = document.getElementById("cartBody");

const itemCount = document.getElementById("itemCount");
const orderTotal = document.getElementById("orderTotal");

let cart = [];

loadProducts();
function loadProducts() {
    products.forEach(product => {
        const category = categories.find(c => c.id === product.categoryId);
        const row = document.createElement("tr");
        row.innerHTML = `
        <td>${product.id}</td>
        <td>${product.name}</td>
        <td>${category.name}</td>
        <td>₹${product.price}</td>
        <td><button>Add</button></td>
        `;
        row.querySelector("button").onclick = function () {

            addProduct(product);

        };
        productBody.appendChild(row);
    });
}
function addProduct(product){
    let item = cart.find(p => p.id === product.id);
    if(item){
        item.quantity++;
    }
    else{
        cart.push({
            id:product.id,
            name:product.name,
            price:product.price,
            quantity:1
        });
    }
    displayCart();

}
function displayCart(){
    cartBody.innerHTML="";
    let totalItems=0;
    let totalAmount=0;
    cart.forEach(item=>{
       const row=document.createElement("tr");
        const lineTotal=item.price*item.quantity;
        totalItems+=item.quantity;
        totalAmount+=lineTotal;
        row.innerHTML=`
        <td>${item.name}</td>
        <td>₹${item.price}</td>
        <td>
        <input type="number" min="0" value="${item.quantity}">
        </td>
        <td>₹${lineTotal}</td>
        <td><button>Remove</button></td>
        `;
        const qty=row.querySelector("input");
        qty.oninput=function(){
            let value=parseInt(this.value);
            if(isNaN(value)||value<0){
                value=0;
            }
            this.value=value;
            item.quantity=value;
            if(value===0){
                cart=cart.filter(p=>p.id!==item.id);
            }
            displayCart();
        };
        row.querySelector("button").onclick=function(){
            cart=cart.filter(p=>p.id!==item.id);
            displayCart();
        };
        cartBody.appendChild(row);
    });
    itemCount.textContent=totalItems;
    orderTotal.textContent="₹"+totalAmount;
}