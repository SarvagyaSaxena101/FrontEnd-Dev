// Q4 - Multi-API Dashboard using Fetch + Promise.all

const BASE_URL = 'http://localhost:3004';

// Fetch functions for each endpoint
function fetchUsers() {
  return fetch(`${BASE_URL}/users`).then(r => r.json());
}

function fetchOrders() {
  return fetch(`${BASE_URL}/orders`).then(r => r.json());
}

function fetchProducts() {
  return fetch(`${BASE_URL}/products`).then(r => r.json());
}

// Load all data simultaneously using Promise.all
Promise.all([fetchUsers(), fetchOrders(), fetchProducts()])
  .then(([users, orders, products]) => {
    // All requests succeeded
    displayValues(users.length, orders.length, products.length);
  })
  .catch(error => {
    console.error('API Error:', error);
    // Show warning but still display whatever we could load
    showWarning('Some data could not be loaded.');
    // Try partial load
    Promise.allSettled([fetchUsers(), fetchOrders(), fetchProducts()])
      .then(results => {
        const userCount = results[0].status === 'fulfilled' ? results[0].value.length : '?';
        const orderCount = results[1].status === 'fulfilled' ? results[1].value.length : '?';
        const productCount = results[2].status === 'fulfilled' ? results[2].value.length : '?';
        displayValues(userCount, orderCount, productCount);
      });
  });

function displayValues(users, orders, products) {
  document.getElementById('usersValue').innerHTML = `<div class="value">${users}</div>`;
  document.getElementById('ordersValue').innerHTML = `<div class="value">${orders}</div>`;
  document.getElementById('productsValue').innerHTML = `<div class="value">${products}</div>`;
}

function showWarning(msg) {
  document.getElementById('warningArea').innerHTML = `<div class="warning">${msg}</div>`;
}
