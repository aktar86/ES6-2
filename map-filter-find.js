const students = [
    {id: 1, name: 'aktar', marks: 50}, 
    {id: 1, name: 'jawad', marks: 60}, 
    {id: 1, name: 'taohid', marks: 67}, 
    {id: 1, name: 'Rahid', marks: 95} 
];

const names = students.map(student => student.name)
// console.log(names)

const gratherThan60= students.filter(student => student.marks > 80)
// console.log(gratherThan60)

const goodStudent= students.find(student => student.marks > 80)
console.log(goodStudent)