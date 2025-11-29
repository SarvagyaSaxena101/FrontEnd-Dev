// Q8 - Order Processing Flow: Async Retry Mechanism
// submitOrder() fails 50% of the time. processOrder() will try up to 3 attempts.

function submitOrder() {
  return new Promise((resolve, reject) => {
    const delay = Math.floor(Math.random() * 1000) + 500; // 500-1500ms
    setTimeout(() => {
      if (Math.random() < 0.5) return reject(new Error('Network or server error'));
      resolve({ orderId: Math.floor(Math.random() * 100000), status: 'confirmed' });
    }, delay);
  });
}

async function processOrder(maxAttempts = 3) {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const result = await submitOrder();
      console.log(`Attempt ${attempt}: Success - Order ID ${result.orderId}`);
      return result;
    } catch (err) {
      console.warn(`Attempt ${attempt}: Failed - ${err.message}`);
      if (attempt === maxAttempts) {
        throw new Error('Order could not be processed');
      }
      // small backoff before retrying
      await new Promise((r) => setTimeout(r, 300));
    }
  }
}

(async () => {
  try {
    await processOrder(3);
    console.log('Order processed successfully');
  } catch (err) {
    console.error('Final result:', err.message);
  }
})();

// To run: `node Q8_order_retry.js`
