// Promises Activity
// 1. Why promises are better than callbacks
// Promises avoid "callback hell" and make async code easier to read and maintain

// 2. Promise 4 examples
let p1 = Promise.resolve(1);
let p2 = Promise.reject("Error");
let p3 = new Promise(res => setTimeout(() => res("Done!"), 1000));
let p4 = fetch('https://jsonplaceholder.typicode.com/posts/1').then(res => res.json());

p1.then(console.log);
p2.catch(console.error);
p3.then(console.log);
p4.then(console.log);
