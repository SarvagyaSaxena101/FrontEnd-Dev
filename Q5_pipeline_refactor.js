// Q5 - Frontend Rush: Avoiding Callback Hell
// Part A: Nested callbacks (callback hell)
function design(cb) { setTimeout(() => { console.log('design'); cb(); }, 1000); }
function build(cb)  { setTimeout(() => { console.log('build'); cb(); }, 1000); }
function test(cb)   { setTimeout(() => { console.log('test'); cb(); }, 1000); }
function deploy(cb) { setTimeout(() => { console.log('deploy'); cb(); }, 1000); }
function celebrate(cb){ setTimeout(() => { console.log('celebrate'); cb(); }, 1000); }

function runCallbackHell() {
  console.log('\nRunning pipeline with nested callbacks (callback hell):');
  design(() => {
    build(() => {
      test(() => {
        deploy(() => {
          celebrate(() => {
            console.log('Pipeline (callbacks) completed');
          });
        });
      });
    });
  });
}

// Part B: Async/await version (cleaner)
function stage(name) {
  return new Promise((resolve) => setTimeout(() => { console.log(name); resolve(name); }, 1000));
}

async function runAsyncPipeline() {
  console.log('\nRunning pipeline with async/await:');
  try {
    await stage('design');
    await stage('build');
    await stage('test');
    await stage('deploy');
    await stage('celebrate');
    console.log('Pipeline (async/await) completed');
  } catch (err) {
    console.error('Pipeline failed:', err.message);
  }
}

/*
Why async/await improves readability:
- It flattens the control flow; steps read top-to-bottom instead of nested callbacks.
- Error handling can be centralized with try/catch instead of passing error callbacks.
- Easier to reason about sequencing and to add/remove steps.
*/

// Run both for demonstration
runCallbackHell();
setTimeout(runAsyncPipeline, 7000); // start async version later to separate logs

// To run: `node Q5_pipeline_refactor.js`
