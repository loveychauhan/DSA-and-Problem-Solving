// function isPrime(n) {
//     if (n <= 1) return false

//     for (let i = 2; i * i <= n; i++) {
//         if (n % i === 0) return false
//     }
//     return true
// }

// console.log(isPrime(13))


// function coPrime(n1, n2) {
//     let divisors = n1 < n2 ? n1 : n2
//     let dividend = n2 > n1 ? n2 : n1

//     while (dividend % divisors !== 0) {
//         const remainder = dividend % divisors
//         dividend = divisors
//         divisors = remainder
//     }

//     if (divisors > 1) return false
//     return true
// }

// console.log(coPrime(2, 8))


// Print Fibonacci Series up to N Terms

// Input: N = 10
// Output: 0, 1, 1, 2, 3, 5, 8, 13, 21, 34


// function fibonacci(n) {
//     if (n <= 0) return []
//     if (n === 1) return [0]

//     const fibo = [0, 1] // [0,1,1,2,3,5,8,13,21,34]
//     let i = 0
//     while (fibo.length !== n) {
//         fibo.push(fibo[i] + fibo[i + 1])
//         i++
//     }
//     return { fibo, 'nth fibo no': fibo[n - 1] }
// }



// console.log(fibonacci(10))

// Check if a Number Belongs to the Fibonacci Series

// Input: 21
// Output: Yes

// function ifNinFibonacci(n) {
//     if (n < 0) return false
//     if (n === 0) return true

//     let a = 0 // 1,1,2,3
//     let b = 1 //  1,2,3,5
//     let next = a + b  // 1,2,3,5,8
//     while (next <= n) {  // <=8
//         if (next === n) return true
//         a = b
//         b = next
//         next = a + b
//     }
//     return false
// }



// console.log(ifNinFibonacci(8))


// Print All Prime Numbers up to N

// Input: N = 20
// Output: 2, 3, 5, 7, 11, 13, 17, 19



// function allPrime(n) {
//     if (n <= 1) return 'none'
//     const primeNums = [2]
//     let num = 3
//     while (num <= n) {
//         let isPrime = true
//         for (let i = 2; i * i <= num; i++) {
//             if (num % i === 0) {
//                 isPrime = false
//                 break;
//             }
//         }
//         if (isPrime === true) primeNums.push(num)
//         num++
//     }

//     return primeNums
// }

// console.log(allPrime(1))


// function allPrime(n) {
//     if (n <= 1) return []
//     let sum = 2
//     let num = 3
//     while (num <= n) {
//         let isPrime = true
//         for (let i = 2; i * i <= num; i++) {
//             if (num % i === 0) {
//                 isPrime = false
//                 break;
//             }
//         }
//         if (isPrime === true) sum += num
//         num++
//     }

//     return sum
// }

// console.log(allPrime(10))




// function isTwinPrime(n1, n2) {
//     if (n1 < 2 || n2 < 2) return false
//     const largeNum = n1 > n2 ? n1 : n2
//     let isPrime = true

//     for (let i = 2; i * i <= largeNum; i++) {
//         if (n1 % i === 0 || n2 % i === 0) {
//             isPrime = false
//             break
//         }
//     }
//     if (isPrime && Math.abs(n2 - n1) === 2) return true
//     return false
// }

// console.log(isTwinPrime(7, 9))   // true
// console.log(isTwinPrime(5, 7)) // true
// console.log(isTwinPrime(9, 11))  // false
// console.log(isTwinPrime(7, 11))  // false


// Print All Fibonacci Numbers up to a Given Limit

// Input: Limit = 100
// Output: 0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89


// function allFibo(n) {
//     if (n <= 0) return [0]
//     let fibo = [0, 1]
//     let i = 0
//     let next = 0;
//     while (next < n) {
//         next = fibo[i] + fibo[i + 1]
//         if (next <= n) fibo.push(next)
//         i++
//     }
//     return fibo
// }

// console.log(allFibo(89))


// Generate Fibonacci Numbers Within a Range

// Input: Start = 10, End = 100
// Output: 13, 21, 34, 55, 89


// function rangeFibo(start, end) {
//     if (start < 0) return [0]
//     let fibo = []
//     let a = 0
//     let b = 1
//     if (a >= start && a <= end) fibo.push(a)
//     if (b >= start && b <= end) fibo.push(b)
//     let next = a + b;
//     while (next <= end) {
//         if (next >= start && next <= end) fibo.push(next)
//         a = b
//         b = next
//         next = a + b

//     }
//     return fibo
// }

// console.log(rangeFibo(1, 1))


// Input: N = 10
// Output: Sum = 44 (2 + 8 + 34)


// function sumOfEvenFibo(n) {
//     if (n <= 0) return 0

//     let a = 0
//     let b = 1
//     let sum = 0

//     for (let i = 0; i < n; i++) {
//         if (a % 2 === 0) sum += a

//         const next = a + b
//         a = b
//         b = next
//         console.log(next)
//     }

//     return sum
// }

// console.log(sumOfEvenFibo(10)) // 44


// function consecutiveFiboIsPrime(n1, n2) {
//     let limit = n1 > n2 ? n1 : n2 // 8
//     let fibo = [0, 1] // [0,1,1,2,3,5]
//     let i = 0 // 0,1,2,3,4
//     while (fibo[i + 1] <= limit) {
//         let next = fibo[i] + fibo[i + 1] // 1,2,3,5,8
//         if (fibo[i + 1] === n1 && next === n2) {
//             let toCheck = fibo[i + 1] + next
//             for (let i = 2; i * i <= toCheck; i++) {
//                 if (toCheck % i === 0) {
//                     return `${toCheck} is not prime`
//                 }
//             }
//             return `${toCheck} is prime`
//         }
//         fibo.push(next)
//         i++
//     }
//     return false
// }

// console.log(consecutiveFiboIsPrime(5, 8))



// Print First N Prime Fibonacci Numbers

// Input: N = 5

// Output: 2, 3, 5, 13, 89


// function firstNPrimeFibo(n) {
//     let a = 0  // 1
//     let b = 1  // 2
//     let primeFibo = []
//     let next = a + b  // 1
//     while (primeFibo.length < n) {
//         a = b 
//         b = next 
//         next = a + b  // 2 
//         let flag = true
//         for (let i = 2; i * i <= next; i++) {
//             if (next % i === 0) flag = false
//         }
//         if (flag === true) primeFibo.push(next)
//     }
//     return primeFibo
// }


// console.log(firstNPrimeFibo(5))


/