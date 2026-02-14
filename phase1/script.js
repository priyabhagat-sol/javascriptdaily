//   day one start js 
// var let const is scoping

// ---------------------------------------------

// var is come first  
var a =10;
console.log("value of is a" ,a);
let b = 20;
console.log("", b);
const c = 30;
console.log("value of is a" ,c);
function priya(){
    var d = 40;
    var e = 50;
    // console.log("" , d);
    console.log(a);
}
priya();
// console.log(d)
// console.log(e);
function outer() {
    let name = "Priya";
    console.log("mark is ", mark);

    function inner() {
        console.log(name);
        let mark = 80;

    }

    inner();
}

outer();
function outer() {
    let count = 0;

    function inner() {
        count++;
        console.log(count);
    }

      return inner
}

let counter = outer();

counter();
counter();
counter();
console.log(this);

let user = {
    name: "Priya",
    age: 22,
    city: "balaghat",
    greet: function() {
        console.log(user.name); 
    }
};

user.greet();
let obj = {
    name: "Outer",
    innerObj: {
        name: "Inner",
        show: function() {
            console.log(this.name);
        }
    }
};

obj.innerObj.show();
console.log(obj.innerObj.name)
console.log(obj.name);
// mujhe life 
//  








