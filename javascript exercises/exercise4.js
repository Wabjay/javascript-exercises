// Question 16
// 16. Create a variable character with value "A". Write code to check if it's an uppercase letter, lowercase letter, or neither (you can assume it's a single character). Print the result. 

const character = "A";
if (character >= 'A' && character <= 'Z') {
    console.log("The character is an uppercase letter.");
} else if (character >= 'a' && character <= 'z') {
    console.log("The character is a lowercase letter.");
} else {
    console.log("The character is neither an uppercase nor a lowercase letter.");
}

// Question 17
// Write code with variables age (value 25) and hasLicense (value true). A person can drive only if they are 18 or older AND have a license. Print whether they can drive or not. 

const age = 25;
const hasLicense = true;
if (age >= 18 && hasLicense) {
    console.log("They can drive.");
} else {
    console.log("They cannot drive.");
}


// Question 18
// Create a variable totalAmount with value 1000 and isMember with value true. If the person is a member, apply a 20% discount, otherwise 5% discount. Calculate and print the final amount. 

const totalAmount = 1000;
const isMember = true;
const discountRate = isMember ? 0.20 : 0.05;
const finalAmount = totalAmount - (totalAmount * discountRate);
console.log("Final amount after discount: " + finalAmount);

// Question 19
// Write code with a variable number (value 15). Print all numbers from 1 to that number, but only print numbers divisible by 3.

const number = 15;
for (let i = 1; i <= number; i++) {
    if (i % 3 === 0) {
        console.log(i);
    }
}

// Question 20
// Create variables hour (value 14) representing time in 24-hour format. Write code that prints "Good morning" (5-11), "Good afternoon" (12-17), "Good evening" (18-21), or "Good night" (22-4).

const hour = 14;
if (hour >= 5 && hour <= 11) {
    console.log("Good morning");
} else if (hour >= 12 && hour <= 17) {
    console.log("Good afternoon");
} else if (hour >= 18 && hour <= 21) {
    console.log("Good evening");
} else {
    console.log("Good night");
}