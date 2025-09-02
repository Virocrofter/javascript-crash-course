// strings 

//log srins and other things
console.log("Hello Wrld");
//ass strings torgether
console.log("My name is " + "Sara");
//Find letter in a string 
console.log("Hi Mama"[0]);
//find the length of a sring
console.log("hi worlds out there".length)

// Variable

let str = 'David';
console.log(str[1]);
console.log(str.length)
//find the last letter ina string
console.log(str[str.length - 1])

// find the data type 
console.log(typeof 'david')
console.log(typeof 9)

// numbers

// they respect order of operation
// can use them as normal in maths  add, sub, div, mult and even modulo (for remainder %) 

//Boolean

console.log(5 < 2)
console.log(2 < 5)
console.log()
console.log()
console.log()
console.log()

// the NULL and the Undefined

//null is equal to nothing
//Undefined, value has not been set 
//Nan means not a number, do not wanna see this means error


//VARIABLES  used to store data

// do not use var, use let and const more

let name = 'colby'
const pi = 3.14

// use Camel case to make variables readable.
let fullName = 'Astro Boy'

// lets value can be changed more, const...assign it once, it will give error

/*

 Celcius to Fahrenheit

 F = C x 1.8 + 32

*/

let celsius = 20;
let Fahrenheit = celsius * 1.8 + 32;

console.log(Fahrenheit)


// "==" and "===" 
// == means to check the values
// === means check the value and data type 

let bool = "1" == 1
let oneBool = "1" === 1

console.log(bool)
console.log(oneBool)

// !== means check the value and data type is not equals to

let twoBool = "1" !== 1
console.log(twoBool)





// CONDITIONALS

let subscribed = false;
let loggedIn = true;

if (subscribed === true) {
    console.log('show the video')
}
else if (loggedIn === true) {
    console.log('tell user to upgrade their subscription')
}
else {
    console.log('tell user to log into account')
}



let cash = 45;
let price = 40;
let x = cash - price;

if (cash > price) {
    console.log(`you paid extra - here is ${x} change`)
}
else if (cash === price) {
    console.log('you paid the exact amount, have a nice day')
}
else {
    console.log(`the money is not enough - you owe ${x * -1} change`)
}







// LOGICAL OPERATORS
// the ampersand compare two side of a statement if one is false returns false 

let icash = 45;
let iprice = 40;
let isOpen = true;

if (icash >= iprice && isOpen === true) {
    console.log('we have enough money to buy the products')
} else {
    console.log('do not go to buy the product')
}

//Logical Operators
// the Or Operator //  two side of a statement if one is true returns true

let ecash = 45;
let eprice = 40;
let eIsOpen = true;

if (ecash >= eprice || eIsOpen) {
    console.log('we have enough money to buy the products')
} else {
    console.log('do not go to buy the product')
}

// falsy values undefined, null, Nan, 0, "" and false ofc

//  thruthy values numbers, strings and {}, [].

// !! and the vlue you wanna check tells if that value is truthy or falsy

console.log(!!0)
console.log(!!{})

// TENARY Operators
// 

let isObese = false;

isObese ? console.log('unhealthy') : console.log('healthy')

let isSubscribed = true;
let loggdIn = true;

let stri = isSubscribed && loggdIn ? 'show the video' : 'hide the video'

console.log(stri)

// use teneray opperator as a small one line if or else statements, if its multi line, do not be lazy use full if and else statements

let acash = 45;
let aprice = 40;
let astoreopen = true

let stra = acash >= aprice && astoreopen ? 'give reciept' : 'do not give reciept'
console.log(stra)





// LOOPS, repeat a done block till if get a conditon to stop

//DRY - Do not repeat yourself

// while (count <= 100) {console.log(count) count = count + 1}


for (let i = 1; i <= 20; i++) {
    if (i % 5 === 0 && i % 3 === 0) {
        console.log(`${i} -> frontend simplified`)
    }
    else if (i % 3 === 0) {
        console.log(`${i} -> frontend`)
    }
    else if (i % 5 === 0) {
        console.log(`${i} -> simplified`)
    }
    else {
        console.log(`${i} -> ${i}`)
    }
}

const strb = "Frontend Simplified"

for (let i = 0; i < strb.length; ++i) {
    console.log(strb[i])
}


// FUNCTIONS
// block of code that serves a specific purpose 

// definition of a function
function welcomePersonToFES(name, surname) {
    console.log(`welcome to FES, ${name} ${surname}`)
}

//call a function 
welcomePersonToFES('Vince', 'okpeks')
welcomePersonToFES('Vince', 'okpeks')

// definition of a function
function sumOfTwoNumbers(num1, num2) {
    return num1 + num2
}

//call a function 
console.log(sumOfTwoNumbers(5, 5))

// definition of a function
function celsiusToFahrenheit(celsius) {
    return celsius * 1.8 + 32
}
/* const celsiusToFahrenheit = (celsius) =>{
    return celsius * 1.8 + 32
}

this is the second way of calling a function
*/

//call a function 
console.log(celsiusToFahrenheit(10))






// ARRAYS

let arr = [10, 20, 30, 40, 50]

// first element of array
console.log(arr[0])

//last element of array
console.log(arr[arr.length - 1])

// add element to the end of an array
arr.push(200)

// filter things from your array but it loops over all arrays
let newArr = arr.filter((element) => {
    if (element < 50) {
        return true
    }
})

console.log(newArr)

/*
THE SHORT WAY ROUND for the array push
will really work if there is only one elemnt to run over

let newArr = arr.filter(element => element < 50) 

})

*/

// Assignment

let grades = ['A+', 'A', 'FAIL']

let newGrades = grades.filter(element => element !== 'FAIL')

console.log(newGrades)

/*
for (let i = 0; grades.length; ++1) {
  if (grades[i] !== 'FAIL) {
  newGrades.push(grades[i])
  }
}
*/

// the array map function, can change elements in an array

let array = [1, 5, 10, 3]

let newArray = array.map(element => 'dog')

console.log(newArray)


// assignment 

let dollars = [1, 5, 10, 3]

let cent = dollars.map(element => element * 100)

for (let i = 0; i < dollars.length; i++) {
    cent.push(dollars[i] * 100)
}

console.log(cent)



//objects 

let users = [
    {
        username: "David",
        email: "david@frontendsimplified.com",
        subscriptionStatus: "VIP",
        discordId: "David Bragg#0001",
        password: "123",
        lessonsCompleted: [0, 1],
    },
    {
        username: "David",
        email: "david@frontendsimplified.com",
        subscriptionStatus: "VIP",
        discordId: "David Bragg#0001",
        lessonsCompleted: [0, 1],
    }
]

function login(email, password) {
    for (let i = 0; i < users.length; ++i) {
        if (users[i].email === email) {
            console.log(users[i]);
            if (users[i].password === password) {
                console.log('log the user in — the details are correct')
            }
            else {
                console.log('password is incorrect - try again')
            }
            return
        }
    }
    console.log("could not find an email that matches")
}

login('david@frontendsimplified.com', 'test123');


//assignment

function register(user) {
    user.push(user)
} 

register({
username: "Zen",
email: "zen@frontendsimplified.com",
password: "zenl123",
subscriptionStatus: "VIP",
discordId: "Zen#0002",
lessonsCompleted: [0, 1]
});

console.log(users)