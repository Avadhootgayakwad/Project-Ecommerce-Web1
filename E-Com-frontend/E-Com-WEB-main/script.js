let cart = [
    {id: 1,name:"radio",Image:"download (2)q.jpg"}
    {id: 2,name:"radio",Image:""}
    {id: 3,name:"radio",Image:""}
    {id: 4,name:"radio",Image:""}
];

// Add product to cart
document.getElementById('add-to-cart')?.addEventListener('click', function() {
    const product = {
        name: 'Product 1',
        price: 10.00
    };
    cart.push(product);
    updateCart();
});

// Update cart on page
function updateCart() {
    let cartItemsContainer = document.getElementById('cart-items');
    let total = 0;

    // Clear previous cart items
    cartItemsContainer.innerHTML = '';

    // Loop through cart items
    cart.forEach(item => {
        let itemElement = document.createElement('div');
        itemElement.textContent = `${item.name} - $${item.price}`;
        cartItemsContainer.appendChild(itemElement);
        total += item.price;
    });

    // Update total
    document.getElementById('total').textContent = `Total: $${total.toFixed(2)}`;
}

// Checkout button functionality
document.getElementById('checkout')?.addEventListener('click', function() {
    alert('Proceeding to checkout!');
});
