


// 1. Print numbers from 1 to 10 using a for loop

for (let i = 1; i <= 10; i++) {
    console.log(i);
}
 

// 2. Print the even numbers between 1 and 20 using a for loop

for (let i = 2; i <= 20; i += 2) {
    console.log(i);
}


// 3. Print the multiplication table of 7 using a for loop

for (let i = 1; i <= 10; i++) {
    console.log(`7 x ${i} = ${7 * i}`)
}


// 4. Print numbers from 10 down to 1 using a for loop

// for (let i = 10; i >= 1; i--) {
//     console.log(i);
// }


// 5. Find the sum of first 50 natural numbers using a for loop

let sum = 0;
for (let i = 1; i <= 5; i++) {
    sum += i;
}
console.log("Sum =", sum); 

// 🔹 While Loop (5 Questions)

// 6. Print numbers from 1 to 5 using a while loop

let i = 1;
while (i <= 5) {
    console.log(i);
    i++;
}


// 7. Print the odd numbers from 1 to 15 using a while loop

let j = 1;
while (j <= 15) {
    if (j % 2 !== 0) {
        console.log(j);
    }
    j++;
}


// 8. Find the factorial of 5 using a while loop

let n = 5;
let fact = 1;
while (n > 0) {
    fact *= n;
    n--;
}
console.log("Factorial:", fact);


// 9. Print numbers from 20 to 10 using a while loop

let k = 20;
while (k >= 10) {
    console.log(k);
    k--;
}


// 10. Keep printing numbers until the sum becomes greater than 30 using a while loop

let m = 1;
let total = 0;
while (total <= 30) {
    console.log(m);
    total += m;
    m++;
}

// 🔹 Do While Loop (5 Questions)

// 11. Print numbers from 1 to 5 using a do...while loop

let a = 1;
do {
    console.log(a);
    a++;
  } while (a <= 5);


// 12. Print the multiples of 3 up to 30 using a do...while loop

let b = 3;
do {
    console.log(b);
    b += 3;
} while (b <= 30);


// 13. Print numbers in reverse order from 15 down to 1 using a do...while loop

let c = 15;
do {
    console.log(c);
    c--;
} while (c >= 1);


// 14. Print numbers until the product exceeds 1000 using a do...while loop

let d = 1;
let product = 1;
do {
    product *= d;
    console.log(d);
    d++;
} while (product <= 1000);


// 15. Use a do...while loop to print numbers from 1 to 10, but skip 5

let e = 1;
do {
    if (e !== 5) {
        console.log(e);
    }
    e++;
} while (e <= 10);

// 🔹 Conditional Statements (5 Questions)

// 16. Take a number and check if it is positive, negative, or zero

let num = parseInt(prompt("Enter a number:"));
if (num > 0) {
    console.log("Positive");
} else if (num < 0) {
    console.log("Negative");
} else {
    console.log("Zero");
}


// 17. Check if a number is even or odd

let number = parseInt(prompt("Enter a number:"));
if (number % 2 === 0) {
    console.log("Even");
} else {
    console.log("Odd");
}


// 18. Print the largest of three numbers using if-else

let x = parseInt(prompt("Enter first number:"));
let y = parseInt(prompt("Enter second number:"));
let z = parseInt(prompt("Enter third number:"));

if (x >= y && x >= z) {
    console.log("Largest is", x);
} else if (y >= x && y >= z) {
    console.log("Largest is", y);
} else {
    console.log("Largest is", z);
}


// 19. Check if a given year is a leap year or not

let year = parseInt(prompt("Enter a year:"));
if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
    console.log("Leap year");
} else {
    console.log("Not a leap year");
}


// 20. Take a number between 1–7 and print the day of the week

let day = parseInt(prompt("Enter a number (1–7):"));
switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;
    case 6:
        console.log("Saturday");
        break;
    case 7:
        console.log("Sunday");
        break;
    default:
        console.log("Invalid number");
}

