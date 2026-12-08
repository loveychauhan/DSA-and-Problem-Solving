//  Print Numbers from 1 to N Using Recursion
// Input: N = 5
// Output: 1 2 3 4 5


// function printNum(num) {
//     if (num <= 0) return
//     printNum(num - 1)
//     console.log(num)
// }

// printNum(-3)

// Print Numbers from N to 1 Using Recursion
// Input: N = 5
// Output: 5 4 3 2 1

// function printNumber(num) {

//     if (num > 0) {
//         console.log(num)
//         printNumber(num - 1)
//         console.log(num)
//     }

// }

// printNumber(5)


// Find Factorial of a Number Using Recursion
// Input: N = 5
// Output: 120

// function factorial(num) {
//     if (num === 0 || num === 1) return 1

//     return num * factorial(num - 1)
// }

// console.log(factorial(5))

// Find the Sum of First N Natural Numbers Using Recursion
// Input: N = 4
// Output: 10


// function sum(num) {
//     if (num === 1) return 1
//     return num + sum(num - 1)

// }

// console.log(sum(4))


// Calculate Power Using Recursion
// Input: a = 2, n = 5
// Output: 32 (Compute aⁿ recursively.)


function calculatePower(a, b) {
    if (b === 0) return 1
    return a * calculatePower(a, b - 1)  // 2 * cp(2, 4   2 * cp(2 , 3   2 * cp(2,2  2 * cp(2 * 1)))

}


console.log(calculatePower(2, 5)) 