
// const numbers = [1, 22, 3, 45, 5, 6];

// numbers.forEach(num => {
//     const doubled = num * 2;
//     console.log(doubled)
// } )

/*
**map : prottekta upadaner upor kaj kore ekta result dibe. 
**forEach:prottekta upadaner upor kichu ekta kaj korbe kintu result dibe na. 

**filter : prottekta upadaner jonno kichu ekta sortho diye chek korbe. sorto sotti hole sei upadanta dibe nahole dibe na.
*/



// const friends = ["Abid", "Jabida", "Tomalika", "Balika"];
// friends.forEach((element,index, array )=> {
//     console.log(index, element, array)
// })

// 📝 Problem 1 
const nums = [2, 4, 6, 8, 10];
nums.forEach(num => {
    console.log(num)
})
console.log('------------------------------------')

// 📝 Problem 2\
const names = ["Abid", "Karim", "Salma", "Rafiq"];
names.forEach((name, index) => {
    console.log(index + 1, name)
})
console.log('------------------------------------')

// 📝 Problem 3 
const numbers = [5, 10, 15, 20];
numbers.forEach(number => {
    let result = number * 2;
    console.log(result)
})
console.log('------------------------------------')

// 📝 Problem 4 
const fruits = ["apple", "banana", "mango"];
fruits.forEach(fruit => {
    let upperCaseFruite = fruit.toUpperCase();
    console.log(upperCaseFruite)
})
console.log('------------------------------------')
// 📝 Problem 5 (Challenge 🎯) 
const products = [
  { name: "Shirt", price: 500 },
  { name: "Pant", price: 800 },
  { name: "Shoe", price: 1200 }
];
products.forEach(product => {
    let name = product.name;
    let price = product.price;
    console.log(name, "-", price)
})