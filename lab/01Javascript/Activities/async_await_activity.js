// Async Await Activity
// 1. Guess the number game (basic)
let secret = Math.floor(Math.random() * 10) + 1;
// let guess = prompt("Guess a number 1-10:"); // Uncomment for browser
// if (Number(guess) === secret) {
//     alert("Correct!");
// } else {
//     alert("Wrong! The number was " + secret);
// }

// 2. Blocking vs non-blocking
// Blocking (sync)
function blockExample() {
    for (let i = 0; i < 1e9; i++) {} // blocks UI
}
// Non-blocking (async)
setTimeout(() => { console.log("Non-blocking!"); }, 1000);

// 3. Real life: sync vs async
// Sync: reading a file (in Node.js)
// Async: fetching data from API

// 4. API fetch method (see Fetch Activity)
