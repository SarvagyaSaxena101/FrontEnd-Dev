// Q1 - The Startup Morning: Async Coffee Maker
// Each step returns a Promise resolving after 1-2 seconds. Random failure simulated.

function randomDelay(min = 1000, max = 2000) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function boilWater() {
  return new Promise((resolve, reject) => {
    const delay = randomDelay();
    setTimeout(() => {
      if (Math.random() < 0.15) return reject(new Error('Boiler malfunction'));
      console.log('Step: Water boiled');
      resolve('Boiled water');
    }, delay);
  });
}

function brewCoffee() {
  return new Promise((resolve, reject) => {
    const delay = randomDelay();
    setTimeout(() => {
      if (Math.random() < 0.15) return reject(new Error('Coffee grounds missing'));
      console.log('Step: Coffee brewed');
      resolve('Brewed coffee');
    }, delay);
  });
}

function pourIntoCup() {
  return new Promise((resolve, reject) => {
    const delay = randomDelay();
    setTimeout(() => {
      if (Math.random() < 0.1) return reject(new Error('Cup cracked'));
      console.log('Step: Coffee poured into cup');
      resolve('Coffee in cup');
    }, delay);
  });
}

// Use Promise chaining (.then()) to simulate the process
boilWater()
  .then(() => brewCoffee())
  .then(() => pourIntoCup())
  .then(() => {
    console.log('Coffee ready for the team!');
  })
  .catch((err) => {
    console.error('Coffee process failed:', err.message);
  });

// To run: `node Q1_async_coffee.js`
