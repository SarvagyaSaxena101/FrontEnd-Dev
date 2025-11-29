// Q2 - Online Food Ordering (map + Error Handling)
const menu = {
  burger: 120,
  pizza: 250,
  fries: 80,
  soda: 40,
  salad: 90
};

function calculateBill(orderItems) {
  // map() items to prices, throw if invalid
  const prices = orderItems.map(item => {
    if (!menu.hasOwnProperty(item)) {
      throw new Error(`Invalid menu item: ${item}`);
    }
    return menu[item];
  });

  // reduce to sum
  const total = prices.reduce((acc, p) => acc + p, 0);
  return total;
}

// Test cases
try {
  const order1 = ['burger', 'fries', 'soda'];
  const bill1 = calculateBill(order1);
  console.log('Order 1:', order1.join(', '), '=> Total =', bill1);

  const order2 = ['pizza', 'salad'];
  console.log('Order 2 Total =', calculateBill(order2));

  // invalid item
  const order3 = ['pizza', 'icecream'];
  console.log('Order 3 Total =', calculateBill(order3));
} catch (err) {
  console.error('Failed to calculate bill:', err.message);
}

// To run: node assignment8_q2_online_food.js
