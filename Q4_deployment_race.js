// Q4 - DevOps Delay: Async Timeout Race
// Server A responds in 2s, Server B in 3s. Use Promise.all and Promise.race.

function serverA() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.2) return reject(new Error('Server A failed'));
      resolve('Server A');
    }, 2000);
  });
}

function serverB() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.2) return reject(new Error('Server B failed'));
      resolve('Server B');
    }, 3000);
  });
}

// Promise.all: wait for all servers
Promise.all([serverA(), serverB()])
  .then((results) => {
    console.log('Deployment completed for all servers:', results.join(', '));
  })
  .catch((err) => {
    console.error('Deployment failed for all:', err.message);
  });

// Promise.race: fastest responder
Promise.race([serverA(), serverB()])
  .then((fastest) => {
    console.log('Fastest response:', fastest);
  })
  .catch((err) => {
    console.error('Fastest response failed:', err.message);
  });

// To run: `node Q4_deployment_race.js`
