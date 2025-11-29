// Q3 - Bug Tracker: Callback to Promise Migration
// Original callback-based function converted to Promise-based `getBugs()`

function fetchBugs(callback) {
  setTimeout(() => callback(["UI glitch", "API timeout", "Login failure"]), 1000);
}

// New Promise-based version
function getBugs() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const simulateFailure = Math.random() < 0.25; // 25% chance to fail
      if (simulateFailure) return reject(new Error('Failed to fetch bugs from API'));
      resolve(["UI glitch", "API timeout", "Login failure"]);
    }, 1000);
  });
}

// Use the Promise-based API and handle errors
getBugs()
  .then((bugs) => {
    // Log neatly using console.table
    console.log('Bugs retrieved:');
    console.table(bugs.map((bug, i) => ({ id: i + 1, description: bug })));
  })
  .catch((err) => {
    console.error('Error fetching bugs:', err.message);
  });

// To run: `node Q3_bug_tracker.js`
