const student =  {
    name: 'aktar',
    1: 50,
    family: {
        title: 'Mia',
        // mother:{
        //     name: 'Rahala begum',
        //     age: 60
        // }
    },
    'home-address': 'kochu khet',
    marks: 90
}
/*
** mother? optional chain
**eta error na diye undefined diye dibe

* jokon amra nested object use korbo seketre jodi kuno ekta jinish na thake tokon amra optional chain use korbo. 
*/
console.log(student.family.mother?.age);
/*
**map : prottekta upadaner upor kaj kore ekta result dibe. 
**forEach:prottekta upadaner upor kichu ekta kaj korbe kintu result dibe na. 

**filter : prottekta upadaner jonno kichu ekta sortho diye chek korbe. sorto sotti hole sei upadanta dibe nahole dibe na.
*/