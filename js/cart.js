// Load and display cart
function loadCart() {
  const cart = JSON.parse(localStorage.getItem('cart')) || []
  const cartList = document.getElementById('cartList')

  // Update statistics
  updateStats(cart)

  // Display cart items
  if (cart.length === 0) {
    cartList.innerHTML = '<p class="empty-msg">Your cart is empty.</p>'
    return
  }

  cartList.innerHTML = cart.map((product, index) => `
    <div class="cart-card" id="card-${index}">
      <img src="${product.image_link || ''}" alt="${product.name}" onerror="this.src='../css/placeholder.png'">
      
      <div class="cart-info">
        <h3>${product.name}</h3>
        <p class="brand">${product.brand || 'Unknown Brand'}</p>
        <p class="price">$${product.price || 'N/A'}</p>
        <p class="rating">⭐ ${product.rating || 'No rating'}</p>
        <a href="${product.product_link}" target="_blank">View Product</a>
        <div class="quantity-control">
          <button class="qty-btn" onclick="changeQuantity(${index}, -1)">−</button>
          <span class="qty-value">${product.quantity || 1}</span>
          <button class="qty-btn" onclick="changeQuantity(${index}, 1)">+</button>
        </div>
      </div>

      <div class="cart-actions">
        <button class="delete-btn" onclick="deleteProduct(${index})">Delete</button>
      </div>
    </div>
  `).join('')
}

// Change quantity
function changeQuantity(index, change) {
  const cart = JSON.parse(localStorage.getItem('cart')) || []
  cart[index].quantity = (cart[index].quantity || 1) + change

  // Remove item if quantity goes to 0
  if (cart[index].quantity <= 0) {
    if (confirm(`Remove "${cart[index].name}" from cart?`)) {
      cart.splice(index, 1)
    } else {
      cart[index].quantity = 1
    }
  }

  localStorage.setItem('cart', JSON.stringify(cart))
  loadCart()
}

// Calculate and update statistics
function updateStats(cart) {
  const prices = cart.map(p => parseFloat(p.price)).filter(p => !isNaN(p))

  const total = cart.reduce((sum, p) => {
    const price = parseFloat(p.price)
    const qty = p.quantity || 1
    return sum + (isNaN(price) ? 0 : price * qty)
  }, 0)

  
  document.getElementById('statTotal').textContent = cart.length
  document.getElementById('statTotalPrice').textContent = `$${total.toFixed(2)}`

  // Also update summary bar
  document.getElementById('totalItems').textContent = `Total Items: ${cart.length}`
  document.getElementById('totalPrice').textContent = `Total Price: $${total.toFixed(2)}`
}

// DELETE — Remove product from cart
function deleteProduct(index) {
  const cart = JSON.parse(localStorage.getItem('cart')) || []
  const name = cart[index].name

  if (confirm(`Remove "${name}" from cart?`)) {
    cart.splice(index, 1)
    localStorage.setItem('cart', JSON.stringify(cart))
    loadCart()
  }
}

// Load cart on page start
loadCart()