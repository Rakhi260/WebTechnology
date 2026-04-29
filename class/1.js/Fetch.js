//fetch: it is a in built js metod used to make http request
//syntax of fetch:
fetch("https://jsonplaceholder.typicode.com/users/1") //dummy url
.then((response) =>{
    return response.json();
})
.then((data) =>{
    console.log(data);
})
.catch((error) =>{
    console.log(error);
})

//activities
//1.where do we use promises in company level
//2.why promises are better then call back
//3.write 3 code example of promises
//4.promisecodew with settimeout function
//5.by using async await write promise example
//6.what is fetch & where do we use fetach at company level
//7.write 4 examples of fetch method
//8.by using async and await write fetch also use promise
//9.fetch post show only 5 records
//10.create fake promise manually and resolve it after 3 sec and reject after 3 sec

//interview questions:
//1.what is promises
//2.what is promises states
//3.difference between promises and call back
//4.what does fetch return
//5.why do we use response.json
//6.difference between thencatch and async await
//7.what is promise chainning************