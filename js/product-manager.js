"use strict";
// Q1: E-Commerce Product Manager (Classes + Objects)
// Product class with methods to apply discount and display details
class Product {
  constructor(id, name, price, category){
    this.id = id;
    this.name = name;
    this.price = Number(price);
    this.category = category;
  }
  applyDiscount(percent){
    // percent: e.g., 10 for 10%
    this.price = +(this.price * (1 - percent/100)).toFixed(2);
  }
  details(){
    return `Product #${this.id}: ${this.name} (${this.category}) - $${this.price.toFixed(2)}`;
  }
}

// Create multiple products and store in array
const products = [
  new Product(1,'Laptop',1500,'electronics'),
  new Product(2,'Headphones',150,'audio'),
  new Product(3,'Office Chair',1200,'furniture'),
  new Product(4,'Notebook',10,'stationery')
];

// Apply 10% discount to one product to demonstrate method
products[0].applyDiscount(10);
console.log('All products:');
products.forEach(p=>console.log(p.details()));

// Display products with price > 1000
const expensive = products.filter(p=>p.price>1000);
console.log('\nProducts with price > 1000:');
expensive.forEach(p=>console.log(p.details()));

module.exports = { Product, products };