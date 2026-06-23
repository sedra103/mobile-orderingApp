import { menuArray } from './data.js';

const menu = document.getElementById('menu');
const checkout = document.getElementById('pre-checkout')
const paymentModal = document.getElementById('payment-modal')
const paymentMessage = document.getElementById('message')
let cart = []

document.addEventListener('click',function(e){
    if (e.target.dataset.add){
        handleAddtoCart(Number(e.target.dataset.add))
    }
    if (e.target.dataset.remove){
        handleRemoveBtn(Number(e.target.dataset.remove))
    }
    if (e.target.id === "checkout"){
        handleCompleteBtn()
    }
})

paymentModal.addEventListener('submit', function(e){
    e.preventDefault()
    checkout.classList.add('hidden')
    checkout.innerHTML = ''
    paymentModal.classList.remove('open')
    paymentMessage.classList.remove('hidden')
})

document.getElementById("feedback-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var rating = document.querySelector('input[name="rating"]:checked').value;

    console.log("Rating: ", rating);
    document.querySelector(".feedback-form").classList.add('hidden')

})

function handleCompleteBtn(){
    paymentModal.innerHTML = `
            <form id="payment-form">
                <h1>Enter card details</h1>
                <input type="text" placeholder="Enter your name" required>
                <input type="number" placeholder="Enter card number" required>
                <input type="password" placeholder="Enter CVV" required>
                <button class="checkout" id="pay" type="submit">Pay</button>
            </form>`
    paymentModal.classList.add('open')
}

function handleRemoveBtn(itemId){
    cart = cart.filter(function(item){
        return item.id !== itemId
    })
    renderCheckout()
}

function handleAddtoCart(itemId){
    const targetItemObj = menuArray.find(function(item){
        return item.id === itemId
    })
    if (targetItemObj){
        cart.push({
        name: targetItemObj.name,
        ingredients: targetItemObj.ingredients,
        id: targetItemObj.id,
        price: getItemPrice(targetItemObj),
        emoji: targetItemObj.emoji
    })
    }

    renderCheckout()
}

function getItemPrice(item){
    return item.isDiscount ? item.price * 0.85 : item.price
}

function renderCheckout(){
    let itemsHtml = ``
    if (cart.length > 0){
        cart.forEach(function(cartItem){
            itemsHtml += `
                <div class="order-items">
                    <p class="order-item">${cartItem.name}</p>
                    <button class="remove-item" data-remove="${cartItem.id}">remove</button>
                    <p class="price">$${cartItem.price}</p>
                </div>`
        })

        const totalPrice = cart.reduce(function(total, item){
            return total + item.price
        }, 0)

        let checkoutHTML = `
                <h1>Your Order</h1>
                ${itemsHtml}
                <hr>
                <div class="order-items">
                    <h1>Total price: </h1>
                    <p class="price">$${totalPrice}</p>
                </div>
                <button class="checkout" id="checkout">Complete Order</button>` 
        checkout.classList.remove('hidden')
        checkout.innerHTML = checkoutHTML

    }else{
        checkout.classList.add('hidden')
        checkout.innerHTML = ''
    }
}


let html = ``

menuArray.forEach(function(item){
    const priceClass = item.isDiscount ? 'price discounted' : 'price'
    const discountPriceHtml = item.isDiscount ? `<p class="discountPrice">$${getItemPrice(item)}</p>` : ''

    html += `
        <div class="menu-item">
                    <h1>${item.emoji}</h1>
                    <div class="menu-item-details">
                        <h2>${item.name}</h2>
                        <p class="description">${item.ingredients.join(',')}</p>
                        <p class="${priceClass}">$${item.price}</p>
                        ${discountPriceHtml}
                    </div>
                    <button class="add-to-cart" id="add-item" data-add="${item.id}">+</button>
        </div>
    `
})


menu.innerHTML = html
