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


// function calculatePower(a, b) {
//     if (b === 0) return 1
//     return a * calculatePower(a, b - 1)  // 2 * cp(2, 4   2 * cp(2 , 3   2 * cp(2,2  2 * cp(2 * 1)))

// }


// console.log(calculatePower(2, 5)) 



//  Find the Sum of Digits of a Number Using Recursion
// Input: N = 1234
// Output: 10

// function sumOfDigit(num) {
//     if (num === 0) return 0
//     let digit = num % 10
//     let quotion = Math.floor(num / 10)
//     return digit + sumOfDigit(quotion)

// }

// console.log(sumOfDigit(1234))


// Reverse a Number Using Recursion
// Input: N = 123
// Output: 321


// function reverse(num, sum = 0) {
//     if (num === 0) return sum
//     const digit = num % 10
//     sum = sum * 10 + digit
//     return reverse(Math.floor(num / 10), sum)


// }
// console.log(reverse(123))



//  Find the Product of Digits of a Number Using Recursion
// Input: N = 234
// Output: 24

// function product(num) {
//     if (num === 0) return 1
//     const digit = num % 10
//     return digit * product(Math.floor(num / 10))
// }

// console.log(product(234))



//  Check if a Number is Palindrome Using Recursion
// Input: N = 121
// Output: Palindrome


// function palindrome(num, sum = 0, check = num) {
//     if (num === 0) return sum === check

//     const digit = num % 10
//     sum = sum * 10 + digit
//     return palindrome(Math.floor(num / 10), sum, check)


// }
// console.log(palindrome(121))

// Count How Many Zeros Are Present in a Number Using Recursion
// Input: N = 102030
// Output: 3


// function countZeros(num, count = 0) {
//     if (num === 0) return count
//     const digit = num % 10
//     if (digit === 0) count++
//     else return countZeros(Math.floor(num / 10), count)

// }


// console.log(countZeros(102030))


// Print All Natural Numbers Between Two Given Numbers Using Recursion
// Input: start = 3, end = 8
// Output: 3 4 5 6 7 8

// function printNaturalNos(a, b) {
//     if (a > b ) return 0
//     console.log(a)
//     printNaturalNos(a + 1, b)

// }

// printNaturalNos(3,8)



// Find the Sum of Even Numbers from 1 to N Using Recursion
// Input: N = 10
// Output: 30

// function sumOfNaturalNos(num) {
//     if (num <= 0) return 0
//     if (num % 2 === 0) return num + sumOfNaturalNos(num - 1)
//     else return sumOfNaturalNos(num - 1)

// }

// console.log(sumOfNaturalNos(5))