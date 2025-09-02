// dot notation 
const student =  {
    name: 'aktar',
    1: 50,
    'home-address': 'kochu khet',
    marks: 90
}
// dot notation 
const studentName = student.name;
console.log(studentName)

// bracket notation
const studentOne = student['1'];
console.log(studentOne )


const studentHome = student['home-address'];
console.log(studentHome )


// loop
for(const key in student){
    const value = student[key]
    console.log(value)
}

const propName = 'marks';
console.log(student[propName])