const API_URL = 'http://makeup-api.herokuapp.com/api/v1/products.json'
let allProducts = []

// Fetch products from API
async function loadProducts() {
  document.getElementById('productGrid').innerHTML = '<p>Loading products...</p>'

  try {
    const response = await fetch(API_URL)
    const data = await response.json()

    // Only take first 550 to avoid overload
    allProducts = data.slice(0, 500)
    displayProducts(allProducts)

  } catch (error) {
    document.getElementById('productGrid').innerHTML = '<p>Failed to load products. Check your internet connection.</p>'
    console.error(error)
  }
}

// Display products on screen
function displayProducts(products) {
  const grid = document.getElementById('productGrid')

  if (products.length === 0) {
    grid.innerHTML = '<p>No products found.</p>'
    return
  }

  grid.innerHTML = products.map(product => `
    <div class="product-card">
      <img src="${product.image_link}" alt="${product.name}" onerror="this.src='../css/placeholder.png'">
      <h3>${product.name}</h3>
      <p class="brand">${product.brand || 'Unknown Brand'}</p>
      <p class="price">$${product.price || 'N/A'}</p>
      <p class="rating"> ${product.rating || 'No rating'}</p>
      <a href="${product.product_link}" target="_blank">View Product</a>
      <button onclick="addToCart(${product.id})">Add to Cart 🛒</button>
    </div>
  `).join('')
}

// Filter by name or budget
function filterProducts() {
  const search = document.getElementById('searchInput').value.toLowerCase()
  const budget = parseFloat(document.getElementById('budgetInput').value)

  let filtered = allProducts

  if (search) {
    filtered = filtered.filter(p => p.name.toLowerCase().includes(search))
  }

  if (!isNaN(budget)) {
    filtered = filtered.filter(p => parseFloat(p.price) <= budget)
  }

  displayProducts(filtered)
}

function addToCart(productId) {
  const product = allProducts.find(p => p.id === productId)
  if (!product) return

  let cart = JSON.parse(localStorage.getItem('cart')) || []

  // Check if already exists — increase quantity instead
  const existing = cart.find(p => p.id === productId)
  if (existing) {
    existing.quantity = (existing.quantity || 1) + 1
    localStorage.setItem('cart', JSON.stringify(cart))
    alert(`Added one more "${product.name}" to cart! (x${existing.quantity}) ✅`)
    return
  }

  // Add new item with quantity 1
  cart.push({
    id: product.id,
    name: product.name,
    brand: product.brand,
    price: product.price,
    rating: product.rating,
    image_link: product.image_link,
    product_link: product.product_link,
    notes: '',
    quantity: 1
  })

  localStorage.setItem('cart', JSON.stringify(cart))
  alert(`"${product.name}" added to cart! ✅`)
}

// Load products on page start
loadProducts()

async function loadProducts() {
  document.getElementById('productGrid').innerHTML = '<p>Loading products...</p>'
  
  // Clear search inputs
  document.getElementById('searchInput').value = ''
  document.getElementById('budgetInput').value = ''

  try {
    const response = await fetch(API_URL)
    const data = await response.json()
    allProducts = data.slice(0, 500)
    displayProducts(allProducts)
  } catch (error) {
    document.getElementById('productGrid').innerHTML = '<p>Failed to load products. Check your internet connection.</p>'
    console.error(error)
  }
}

// Scroll to Top
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

// Show/hide button based on scroll position
window.addEventListener('scroll', () => {
  const btn = document.getElementById('scrollTopBtn')
  btn.style.display = window.scrollY > 300 ? 'block' : 'none'
})