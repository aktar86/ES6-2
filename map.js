 /*

মনে রাখার পয়েন্ট

map() সবসময় একই length এর নতুন array return করে।

মূল array (original array) পরিবর্তন হয় না।

যদি শুধু condition অনুযায়ী element বেছে নিতে চাও → filter() ব্যবহার করো।

যদি শুধু loop করতে চাও কিন্তু কিছু return করার দরকার নাই → forEach() ব্যবহার করো।


**map : prottekta upadaner upor kaj kore ekta result dibe. 
**forEach:prottekta upadaner upor kichu ekta kaj korbe kintu result dibe na. 

**filter : prottekta upadaner jonno kichu ekta sortho diye chek korbe. sorto sotti hole sei upadanta dibe nahole dibe na.
*/


// const nums = [5, 3, 7];
// let output = nums.filter(n => n%2);
// console.log(output);

// const doub = num => num * 2;

function doub(num){
    return num * 2;
}

const nums = [1, 2, 3, 4];
// const doubled = nums.map(doub);
// const doubled = nums.map(num => doub(num));
// console.log(doubled);


const frinds = ['abid', 'jabida', 'tomalika', 'balika'];
const friendsLength = frinds.map(friend => friend.length)
const firstLetter = frinds.map(friend => friend.at(0))
const lastLetter = frinds.map(friend => friend[friend.length -1])
const lastLetterAt = frinds.map(friend => friend.at(-1).toUpperCase())

// console.log(firstLetter);
// console.log(lastLetter);
// console.log(lastLetterAt);



const friends = ["Abid", "Nadia", "Karim"];
const upperCaseName = friends.map(name => name.toLocaleUpperCase());
// console.log(upperCaseName);

const users = [
  { id: 1, name: "Aktar" },
  { id: 2, name: "Rahim" },
  { id: 3, name: "Karim" }
];

const userName = users.map(user => user.name);
// console.log(userName)


// chatGPT Problem Task 
const prices = [100, 200, 300, 400];
const addedVat = prices.map(price => price + (price * 15 / 100))
// console.log(addedVat)

const products = [
  { name: "Laptop", price: 800 },
  { name: "Phone", price: 500 },
  { name: "Tablet", price: 300 },
  { name: "Headphone", price: 100 }
];

const productsDiscount = products.map(product => {
    let disPrice = product.price - (product.price * 20 / 100)
     return {
        name: product.name,
        price: disPrice,
     }
    })
// console.log(productsDiscount)

// tast 03 
const students = [
  { name: "Abid", marks: [80, 75, 90] },
  { name: "Nadia", marks: [60, 65, 70] },
  { name: "Karim", marks: [95, 85, 100] }
];

const studentsAverageMarks = students.map(student => {
    let marks = student.marks;
    let sum = 0;

    for(const mark of marks){
        sum = sum + mark;
    }
    let studentAverage =  sum / marks.length;
    studentAverage.toFixed(2);

    return {
        name: student.name,
        average: parseFloat(studentAverage.toFixed(2))
    }
})
// console.log(studentsAverageMarks)

// task 4 
const employees = [
  { name: "Hasan", salary: 30000 },
  { name: "Rana", salary: 45000 },
  { name: "Mehedi", salary: 50000 },
  { name: "Nusrat", salary: 40000 }
];

const employeesAnnualSalary = employees.map(employee => {
    return {
        name: employee.name,
        annualSalary: employee.salary * 12
    }
})

// console.log(employeesAnnualSalary)

// task 5 
const cities = ["Dhaka", "Chittagong", "Sylhet", "Khulna"];
const objCities = cities.map(city => {
    return {
        name: city.toUpperCase(),
        length: city.length
    }
})

// console.log(objCities)

// task 6 
const items = ["apple", "banana", "mango", "orange"];
const itemObj = items.map(item => {
    let lowercase = item.toLowerCase();
    let itemArray = lowercase.split('');
    let vowel = ['a','e','i', 'o','u']
    let counter = 0;
    
    for(const i of itemArray){
        if(vowel.includes(i)){
            counter++
        }
    }

    return {
        name: item.toUpperCase(),
        vowels: counter
    };
})

console.log(itemObj)