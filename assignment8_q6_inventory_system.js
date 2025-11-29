// Q6 - E-Commerce Inventory System
const products = [
  { id: 1, name: 'Laptop', category: 'Electronics', price: 900, stock: 5 },
  { id: 2, name: 'Headphones', category: 'Electronics', price: 120, stock: 15 },
  { id: 3, name: 'T-Shirt', category: 'Clothing', price: 20, stock: 50 },
  { id: 4, name: 'Jeans', category: 'Clothing', price: 40, stock: 8 },
  { id: 5, name: 'Coffee Beans', category: 'Grocery', price: 15, stock: 3 },
  { id: 6, name: 'Olive Oil', category: 'Grocery', price: 25, stock: 12 }
];

// 1. getLowStockProducts() → using filter()
function getLowStockProducts(threshold = 5) {
  return products.filter(p => p.stock <= threshold);
}

// 2. sortProductsByPrice() → using sort() (returns new array)
function sortProductsByPrice(ascending = true) {
  return [...products].sort((a, b) => ascending ? a.price - b.price : b.price - a.price);
}

// 3. calculateTotalInventoryValue() → using reduce()
function calculateTotalInventoryValue() {
  return products.reduce((acc, p) => acc + p.price * p.stock, 0);
}

// 4. groupByCategory() → using reduce() + object grouping
function groupByCategory() {
  return products.reduce((acc, p) => {
    if (!acc[p.category]) acc[p.category] = [];
    acc[p.category].push(p);
    return acc;
  }, {});
}

// Tests
console.log('Low stock (<=5):', getLowStockProducts().map(p => p.name));
console.log('Sorted by price (asc):', sortProductsByPrice().map(p => `${p.name}($${p.price})`));
console.log('Total inventory value: $' + calculateTotalInventoryValue());
console.log('Grouped by category:', groupByCategory());

// To run: node assignment8_q6_inventory_system.js
