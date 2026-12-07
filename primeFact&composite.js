// 1. Find the Prime Factorization (Return as an Array)
// Input: N = 84
// Output: [2, 2, 3, 7]

// function primeFactorization(num) {
//     let dividend = num
//     const primeFactors = []
//     let loopCount = 0
//     let factor = 2
//     while (dividend > 1) {
//         loopCount++
//         if (dividend % factor === 0) {
//             primeFactors.push(factor)
//             dividend = Number(dividend / factor)
//         } else {
//             factor++
//         }

//     }
//     console.log(loopCount)
//     return primeFactors
// }

// console.log(primeFactorization(120))

// Factorization in Exponent Form
// Input: N = 360
// Output: "2^3 × 3^2 × 5^1"


// function primeFactorizationInExpoForm(num) {
//     let dividend = num
//     const primeFactors = {}
//     let factor = 2
//     while (dividend > 1) {

//         if (dividend % factor === 0) {
//             primeFactors[factor] = (primeFactors[factor] || 0) + 1
//             dividend = Number(dividend / factor)
//         } else {
//             factor++
//         }

//     }
//     return primeFactors
// }

// const obj = primeFactorizationInExpoForm(360)

// let str = ''
// Object.keys(obj).forEach(key => {
//     str += `${key}^${obj[key]} × `
// })

// console.log(str.substring())


// Input: N = 100
// Output: Distinct Prime Factors = 2 (Because 100 → 2, 5)

// function primeFactorCount(num) {
//     let dividend = num
//     const primeFactors = []
//     let factor = 2
//     while (dividend > 1) {

//         if (dividend % factor === 0) {
//             if (primeFactors[primeFactors.length - 1] !== factor) primeFactors.push(factor)
//             dividend = Number(dividend / factor)
//         } else {
//             factor++
//         }

//     }

//     return { 'length': primeFactors.length, primeFactors }
// }

// console.log(primeFactorCount(100))


// 4. Check if a Number Is a Powerful Number
// A number is powerful if every prime factor appears with an exponent ≥ 2.

// Input: N = 36
// Output: Powerful Number(36 → 2² × 3² → all exponents ≥ 2)


// function isPowerful(num) {
//     let dividend = num
//     const primeFactors = {}
//     let factor = 2
//     while (dividend > 1) {

//         if (dividend % factor === 0) {
//             primeFactors[factor] = (primeFactors[factor] || 0) + 1
//             dividend = Number(dividend / factor)
//         } else {
//             factor++
//         }

//     }


//     for (const key of Object.keys(primeFactors)) {
//         if (primeFactors[key] < 2) return { 'ispowerful': false, primeFactors }
//     }

//     return { 'ispowerful': true, primeFactors }


// }

// console.log(isPowerful(360))


// function productOfdistinctFactor(num) {
//     let dividend = num
//     let product = 1
//     let lastFactor = 1
//     let factor = 2
//     while (dividend > 1) {
//         if (dividend % factor === 0) {
//             if (lastFactor !== factor) {
//                 product *= factor
//                 lastFactor = factor
//             }
//             dividend = dividend / factor   // 75 , 25
//         } else {
//             factor++
//         }
//     }


//     return { 'ispowerful': true, product }


// }

// console.log(productOfdistinctFactor(150))


// Input: N = 30
// Output: Square-Free Number (2 × 3 × 5 → no repeats)

// function squareFree(num) {
//     if (num <= 0) return 'not Square Free number'
//     let dividend = num
//     let factor = 2
//     let squareChecker = 1
//     while (dividend > 1) {
//         if (dividend % factor === 0) {
//             dividend = dividend / factor
//             if (factor === squareChecker) return 'not Square Free number'
//             squareChecker = factor
//         } else {
//             factor++
//         }
//     }
//     return 'Square-Free Number'
// }

// console.log(squareFree(0))



// function isSmithNumber(num) {
//     let dividend = num
//     let factor = 2
//     let sum = 0

//     let sumOfnum = 0
//     let tempNum = num

//     while (tempNum > 0) {
//         sumOfnum = sumOfnum + tempNum % 10
//         tempNum = Math.floor(tempNum / 10)

//     }


//     while (dividend > 1) {
//         if (num === factor) return false
//         if (dividend % factor === 0) {
//             let tempFact = factor
//             while (tempFact / 10 > 0) {
//                 sum += tempFact % 10
//                 tempFact = Math.floor(tempFact / 10)
//             }
//             dividend = dividend / factor
//         } else factor++
//     }

//     if (sumOfnum === sum) return true
//     else return false

// }

// console.log(isSmithNumber(666)) // true
// console.log(isSmithNumber(22))  // true
// console.log(isSmithNumber(12))  // false
// console.log(isSmithNumber(13))  // false

// / Input: N = 18
// Output: Not Ugly (Because 18 → 2 × 3 × 3 → allowed)
// Input: N = 14
// Output: Not Ugly (Contains 7)


// function uglyNumber(num) {
//     let dividend = num
//     let divisor = 2
//     while (dividend > 1) {
//         if (divisor > 5) return 'not ugly'
//         if (dividend % divisor === 0) {
//             dividend = dividend / divisor
//         } else {
//             divisor++
//         }
//     }

//     return ` ugly number`
// }


// console.log(uglyNumber(18))




//karperkar number


// function karperkarNumber(num) {
//     let digit = 0
//     let temp = num
//     while (temp >= 1) {
//         temp = temp / 10
//         digit++
//     }
//     console.log(digit)
//     let lastDigits = num ** 2 % 10 ** digit
//     let firstDigits = Math.floor(num ** 2 / 10 ** digit)
//     console.log(num ** 2, 10 ** digit)
//     if (lastDigits + firstDigits === num) return `karperkar number`

//     return `not karperkar number`
// }

// console.log(karperkarNumber(10))


// function happyNumber(num) {
//     const seen = new Set()
//     while (num !== 1) {
//         if (seen.has(num)) return `not happy number`
//         seen.add(num)
//         let sum = 0
//         while (num > 0) {
//             let rem = num % 10
//             sum = sum + rem ** 2
//             num = Math.floor(num / 10)
//         }

//         num = sum
//     }

//     return `happy Number`
// }

// console.log(happyNumber(3))



// function happyNumber(num) {
//     if (!Number.isSafeInteger(num) || num <= 0) {
//         return 'not happy number'
//     }

//     while (num !== 1) {
//         let sum = 0

//         while (num > 0) {
//             let rem = num % 10
//             sum += rem ** 2
//             num = Math.floor(num / 10)
//         }

//         if (sum === 4) return 'not happy number'

//         num = sum
//     }

//     return 'happy Number'
// }

// console.log(happyNumber(2))  // not happy number
// console.log(happyNumber(7))  // happy Number
// console.log(happyNumber(12)) // happy Number


// . Number Base Conversion (Any Base to Any Base)
// Input: Number = "101101", From Base = 2, To Base = 10
// Output: 45


// function baseConversion(num, from, to) {
//     let dec = num
//     let bin = num
//     if (from === to) return num
//     if (from < to) {
//         let i = 0
//         let sum = 0
//         while (dec > 0) {
//             let rem = dec % 10
//             sum = sum + rem * to ** i
//             dec = Math.floor(dec / i)
//             i++
//         }
//         return sum;
//     }


//     if (from > to) {
//         let arr = []
//         while (bin !== 0) {
//             let rem = bin % to
//             arr.push(rem)
//             bin = Math.floor(bin / to)
//         }
//         return arr.reverse().join("")
//     }


// }


// console.log(baseConversion(1101, 2, 8))


// Input: a = 5, b = 6
// Output: a = 6, b = 5


// function swapNumber(a, b) {

//     a = a + b // 6
//     b = a - b  // 2 
//     a = a - b // 4
    
//     return { a, b }

// }

// const { a, b } = swapNumber(2, 4)

// console.log(a, b)