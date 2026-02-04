// Question-3

let calculator= {
    a: 0,
    b: 0,

    read() {
        this.a= Number(prompt("Enter first number"));
        this.b= Number(prompt("Enter second number"));
    },

    add() {
        return this.a + this.b;
    },

    subtract(){
        return this.a - this.b;
    },
    multiply() {
        return this.a * this.b;
    }
};

calculator.read();
console.log("Addition:", calculator.add());
console.log("Subtraction:", calculator.subtract());
console.log("Multiplication:", calculator.multiply());




// Question-2 

let temperatureConverter = {
    celsius: 0,

    read() {
        this.celsius = Number(prompt("Enter temperature in Celsius:"));
    },

    toFahrenheit() {
        return (this.celsius * 9/5) + 32;
    },

    toKelvin() {
        return this.celsius + 273.15;
    },

    display() {
        console.log("Celsius:", this.celsius);
        console.log("Fahrenheit:", this.toFahrenheit());
        console.log("Kelvin:", this.toKelvin());
    }
};
temperatureConverter.read();
temperatureConverter.display();



// Question-3

var x = 5;

function first() {
    console.log(x);   // Line 1
    var y = 10;

    function second() {
        console.log(y);   // Line 2
        console.log(z);   // Line 3
        var z = 20;
    }

    second();
}

first();
console.log(y);  // Line 4

//Output
// 5
// 10
// undefined
// ReferenceError: y is not defined


/* 
When first() is called in line 1 console.log(x), x is a global variable with value 5.
So it prints 5

Now the function second() is called from inside first().

In Line 2 -> console.log(y)

y is declared in function first() as:

var y = 10;

Since second() is inside first(), it can access y through the scope chain.

*/


// How Hoisting Affects console.log(z) (Line 3)
// Line 3 -> console.log(z)
// Inside second() we have
// console.log(z);
// var z = 20;
// Due to hoisting js internally treats this as:

// var z;
// console.log(z);
// z = 20;


// The declaration var z is hoisted to the top of the function but it's value is not assigned yet.
// So at the time of console.log(z) z exists but its value is undefined

// Therefore output is: undefined


// 4. Scope Chain for console.log(y) in second()

// When this line runs: console.log(y);

// JavaScript looks for y first in function second()

// second() -> not found

//Then  In outer function first() -> found (var y = 10)

//So, Global scope is not needed

// This is called scope chain lookup.
// So second() can access y because of lexical scoping.



// 5. What Happens at Line 4 – console.log(y) Outside first()?
// console.log(y);


// y is declared inside first() using var so its scope is limited to the function first()

// Outside the function:

// y does NOT exist so JavaScript throws
// ReferenceError: y is not defined

// Because variables declared with var inside a function are not accessible globally



// 6. Modify Code Using let Instead of var
// Modified version:
// let x = 5;

// function first() {
//     console.log(x);
//     let y = 10;

//     function second() {
//         console.log(y);
//         console.log(z);
//         let z = 20;
//     }

//     second();
// }

// first();
// console.log(y);


//6. Differences Observed
// The behavior of z with let z = 20 is different because
// let variables are not hoisted like var, they are hoisted but they exist in the Temporal Dead Zone(TDZ)(all code above it's initialization is the TDZ)

// So this line:
// console.log(z);
// let z = 20;
// will now throw ReferenceError as we  cannot access z before initialization instead of printing undefined.

// b) Behavior of y
// console.log(y);


// Still gives ReferenceError as y is not defined
// because let is block scoped, so y only exists inside the function where it is declared or that function block 