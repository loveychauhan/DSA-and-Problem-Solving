// Print All Multiples of a Number up to N

// Input: Number = 4, Limit = 30
// Output: [4, 8, 12, 16, 20, 24, 28]


// function multipleOfN(num, limit) {
//     let i = 1

//     const arr = []
//     while (num * i <= limit) {
//         arr.push(num * i)
//         i++
//         console.log(i)
//     }
//     return arr
// }


// console.log(multipleOfN(4, 30))


// Find the HCF (Highest Common Factor) or GCD of Two Numbers

// Input: 12, 18
// Output: HCF = 6



// function GCD(num1, num2) {
//     let iterator = num1
//     let gcd = 1
//     if (num1 > num2) {
//         iterator = num2
//     }


//     for (let i = iterator; i >= 1; i--) {
//         if (num1 % i === 0 && num2 % i === 0) {
//             gcd = i
//             break;
//         }
//     }

//     return gcd
// }

// console.log(GCD(14, 21))

// Find the LCM (Least Common Multiple) of Two Numbers

// Input: 12, 18
// Output: LCM = 36



// function lcm(num1, num2) {
//     let lcm = 1
//     let divisible = 2
//     if (num1 === 0 || num2 === 0) {
//         return lcm = 0
//     }
//     while (num1 !== 1 || num2 !== 1) {

//         if (num1 % divisible === 0 || num2 % divisible === 0) {
//             lcm = lcm * divisible

//             console.log('num1', num1, 'num2', num2, 'divisible', divisible, 'lcm', lcm)
//         }

//         if (num1 % divisible === 0) {
//             num1 = num1 / divisible
//         }
//         if (num2 % divisible === 0) {
//             num2 = num2 / divisible
//         }

//         if (num1 % divisible !== 0 && num2 % divisible !== 0) divisible++




//     }
//     return lcm

// }

// console.log(lcm(1, 25))


// Count the Total Number of Factors of a Number

// Input: N = 24
// Output: 8 Factors

// 1, 2, 3, 4, 6, 8, 12


// function numbeOfFactor(num) {
//     if (num === 1) return 1
//     if (num === 2) return 2
//     let factors = 2


//     for (let i = 2; i <= Math.sqrt(num); i++) {
//         if (num % i === 0 && i !== num / i) factors += 2
//         if (num % i === 0 && i === num / i) factors++
//     }

//     return factors
// }

// console.log(numbeOfFactor(24))

// Sum of All Factors of a Number
// Input: N = 12
// Output: Sum = 28


// function sumofFactors(num) {
//     const factors = []
//     if (num === 1) return 1
//     let sum = 1 + num


//     for (let i = 2; i <= Math.sqrt(num); i++) {
//         if (num % i === 0) {
//             if (i === num / i) {
//                 sum += i
//             }
//             else {
//                 sum += i + num / i
//             }
//         }
//     }
//     console.log(factors)
//     return sum
// }

// console.log(sumofFactors(12))



// Find the Greatest Factor of a Number (Other Than Itself)

// Input: N = 36
// Output: 18

// function greatestFactor(num) {
//     let factor = 1

//     if (num % 2 === 0) return num / 2

//     for (let i = 2; i <= Math.sqrt(num); i++) {
//         if (num % i === 0) {
//             return num / i
//         }
//     }

//     return factor

// }

// console.log(greatestFactor(51))



// Check if a Number is a Perfect Number

// Input: N = 28
// Output: Perfect Number
// If sum of all proper divisors = number → Perfect Number.



// function perfectNumber(num) {
//     if (num <= 1) return false;
//     let sum = 1
//     for (let i = 2; i <= Math.sqrt(num); i++) {
//         if (num % i === 0) {
//             if (i === num / i) {
//                 sum += i
//             }
//             else {
//                 sum += i + num / i
//             }
//         }
//     }
//     if (sum === num) return true
//     return false
// }

// console.log(perfectNumber(12))



// Find the HCF and LCM of Three Numbers

// Input: 8, 12, 16
// Output: HCF = 4, LCM = 48



// function factors(num) {
//     const factors = []

//     for (let i = 1; i <= Math.sqrt(num); i++) {
//         if (num % i === 0) {
//             factors.splice(factors.length / 2, 0, i)
//             if (i !== num / i) factors.splice(factors.length / 2 + 1, 0, num / i)
//         }
//     }
//     console.log(factors)
// }

// factors(25)



// function HCF(n1, n2, n3) {
//     let hcf = 1
//     for (let i = 1; i <= Math.sqrt(n1); i++) {
//         if (n1 % i === 0) {
//             const otherPair = n1 / i
//             if (n2 % otherPair === 0 && n3 % otherPair === 0) {
//                 hcf = otherPair
//                 break
//             }
//             if (n2 % i === 0 && n3 % i === 0) {
//                 hcf = i
//             }
//         }
//     }
//     return hcf
// }

// console.log(HCF(8, 16, 32))
// console.log(HCF(12, 15, 21))
