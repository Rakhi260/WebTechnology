// Fetch Activity
// 1. Basic fetch
fetch('https://jsonplaceholder.typicode.com/posts/1')
    .then(response => response.json())
    .then(data => console.log(data));

// 2. Async/await with fetch
async function fetchData() {
    let response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
    let data = await response.json();
    console.log(data);
}
fetchData();

// 3. Fetch user display names in HTML list
async function fetchUsers() {
    let res = await fetch('https://jsonplaceholder.typicode.com/users');
    let users = await res.json();
    let ul = document.createElement('ul');
    users.forEach(u => {
        let li = document.createElement('li');
        li.textContent = u.name;
        ul.appendChild(li);
    });
    document.body.appendChild(ul);
}
fetchUsers();

// 4. Fetch post, show only first 5 results
fetch('https://jsonplaceholder.typicode.com/posts')
    .then(res => res.json())
    .then(posts => {
        posts.slice(0, 5).forEach(post => console.log(post.title));
    });

// 5. Fake promise: resolve after 3s, reject after 3s
function fakePromise(resolve = true) {
    return new Promise((res, rej) => {
        setTimeout(() => {
            resolve ? res("Resolved!") : rej("Rejected!");
        }, 3000);
    });
}
fakePromise().then(console.log).catch(console.error);
fakePromise(false).then(console.log).catch(console.error);
