"use strict";
// Q9: Shopping Cart Total (Classes + RegExp for Coupon)
class Cart {
  constructor(){
    this.items = [];
  }
  addItem(name, price, qty=1){
    this.items.push({name, price: Number(price), qty: Number(qty)});
  }
  getTotal(){
    return this.items.reduce((s,it)=> s + it.price * it.qty, 0);
  }
  applyCoupon(code){
    // coupon formats: SAVE20 or DISC10
    const m = code.match(/^(?:SAVE|DISC)(\d{1,2})$/i);
    if(!m) return { valid:false, message:'Invalid coupon' };
    const pct = Number(m[1]);
    const total = this.getTotal();
    const final = +(total * (1 - pct/100)).toFixed(2);
    return { valid:true, percent:pct, original: total.toFixed(2), final: final };
  }
}

// Test
const cart = new Cart();
cart.addItem('Laptop',45000,1);
cart.addItem('Shoes',2500,2);
cart.addItem('Book',600,1);
console.log('Cart total:', cart.getTotal().toFixed(2));
console.log('Apply SAVE10:', cart.applyCoupon('SAVE10'));
console.log('Apply DISC5:', cart.applyCoupon('DISC5'));
console.log('Apply BADCODE:', cart.applyCoupon('BADCODE'));

module.exports = { Cart };