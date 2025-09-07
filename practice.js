console.log("komal");

 const numbers = [2,3,4,5];
 const square = numbers.map(num => num *num);
 console.log(square);

 const words = ["hello", "komal", "keep learning"];
const uppercase = words.map(word=> word.toUpperCase());
console.log(uppercase)



const items = [
    { price: 10, quantity: 2 },
    { price: 5, quantity: 5 },
    { price: 8, quantity: 3 }
];
const totalPrice = items.map(item => item.price *item.quantity);
console.log(totalPrice)

// FILTER

// Given an array of numbers, return an array with only even numbers.

const numbers2 = [1, 2, 3, 4, 5, 6, 7, 8];
const even = numbers.filter(num => num % 2 === 0);
console.log(even)

const nos = [1, 2, 3, 4, 5, 6, 7, 8];
const odd = nos.filter(num=> num % 2==! 0);
console.log(odd);


const words2 = ["apple", "bat", "banana", "cat", "grape"];
const string = words.filter( word => word.length <=5 );
console.log(string)


const students = [
    { name: "John", marks: 35 },
    { name: "Alice", marks: 50 },
    { name: "Bob", marks: 40 },
    { name: "Emma", marks: 30 }
];
const passed = students.filter(student => student.marks >=40);
console.log(passed)


// using forEach

// Given an array of numbers, print each number multiplied by 2.

const numbers1 = [1, 2, 3, 4, 5];
numbers1.forEach (num => {
    console.log(num*2);
})


// Print each word in an array along with its length.

const words1 = ["JavaScript", "React", "Node", "MongoDB"];
words.forEach(letter =>{
    console.log(letter.length);
})


// Given an array of products, print the product name and price in
//  the format: "Product: Laptop, Price: 50000".

const products = [
    { name: "Laptop", price: 50000 },
    { name: "Phone", price: 30000 },
    { name: "Tablet", price: 20000 }
];

products.forEach(function(product) {
  console.log("Product: " + product.name + ", Price: " + product.price);
});