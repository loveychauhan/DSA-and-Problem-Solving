// // const digit = [2, 4, 6, 5] 

// const digit = [2, 4, 6, 5]

// const len = digit.length
// let sum = 0

// digit.forEach((dig, index) => {
//     sum += dig * Math.pow(10, index)
// });

// console.log(sum)


// const N = 12345 => [1,2,3,4,5]
// const arr = []
// function splitDigit(num) {

//     while (num > 0) {
//         const digit = num % 10
//         arr.push(digit)
//         num = Math.floor(num / 10)
//     }

// }

// splitDigit(12345)

// console.log(arr.reverse())

// function removeDecimal(num) {
//     while (num % 1 !== 0) {
//         num = num * 10
//     }
//     console.log(num)
// }

// const num = 12.34
// removeDecimal(num)


// function separateFraction(num) {
//     if (num > 0) {
//         const wholeNumber = Math.floor(num)
//         const fraction = Number(num - wholeNumber).toFixed(2)
//         console.log(wholeNumber, fraction)
//     } else {
//         const wholeNumber = Math.ceil(num)
//         const fraction = Number(num - wholeNumber).toFixed(2)
//         console.log(wholeNumber, fraction)
//     }

// }

// separateFraction(-12.34)

// function countDigits(num) {

//     let wholeNumberCount = 0
//     const wholeNumber = Math.floor(num)

//     const fraction = Number(num - wholeNumber).toFixed(10)


//     console.log(wholeNumber, fraction)


// }

// countDigits(12.344)


// function makeFraction(whole, fraction) {

//     let wholeNumber = 0
//     let fractionValue = 0
//     console.log(whole.length)
//     whole.map((num, index) => {
//         wholeNumber += num * Math.pow(10, (whole.length - index - 1))
//     })
//     fraction.map((num, index) => {
//         fractionValue += num * Math.pow(10, (fraction.length - index - 1))
//     })
//     console.log(wholeNumber, fractionValue)
// }

// makeFraction([1, 2], [3, 4])

// function palindrome(num) {
//     let numTocheck = num
//     let sum = 0

//     while (numTocheck > 0) {
//         const digit = numTocheck % 10
//         sum = digit + sum * 10
//         numTocheck = Math.floor(numTocheck / 10)

//     }
//     if (sum === num) {
//         console.log('this is a palindrome')
//         return true
//     }
// }

// const text = palindrome(121)
// console.log(text)


// function armstrong(num) {
//     const numTocheck = num
//     let count = 0
//     const arr = []

//     while (num > 0) {
//         arr.push(num % 10)
//         num = Math.floor(num / 10)
//         count++

//     }
//     const sum = arr.reduce((acc, cur) => {
//         return acc + Math.pow(cur, count)
//     }, 0)

//     if (sum === numTocheck) {
//         console.log('this is an armstrong number')
//     } else {
//         console.log('this is not an armstrong number')
//     }

// }

// armstrong(153)

// function sumOfdigit(num) {
//     const numTocheck = num
//     let sum = 0

//     while (num > 0) {
//         const digit = num % 10
//         sum += digit
//         num = Math.floor(num / 10)

//     }

//     console.log(sum)
// }

// sumOfdigit(153)


// function avgOfdigit(num) {
//     let sum = 0
//     let count = 0

//     while (num > 0) {
//         const digit = num % 10
//         sum += digit
//         num = Math.floor(num / 10)
//         count++

//     }

//     console.log(sum / count)
// }

// avgOfdigit(0)

// function maxMin(num) {
//     let max = 0
//     let min = 9

//     if (num === 0) {
//         max = 0
//         min = 0
//     }

//     while (num > 0) {
//         const digit = num % 10
//         if (digit > max) {
//             max = digit
//         } if (digit < min) { 
//             min = digit
//         }

//         num = Math.floor(num / 10)

//     }


//     console.log(max, min)
// }

// maxMin(1234)

function factorial(num) {

    let fact = 1

    for (let i = 0; i < num; i++) {
        fact = fact * (num - i)
    }
    return fact
}

// factorial(1)



// function strongNumber(num) {

//     const toCheck = num
//     let sum = 0

//     while (num > 0) {
//         const digit = num % 10
//         sum += factorial(digit)
//         num = Math.floor(num / 10)

//     }
//     if (sum === toCheck) {
//         console.log('this is strong number')
//     } else {
//         console.log('not strong')
//     }

// }

// strongNumber(145)



// automorphicNumber  25 ** 2 => 625 last 2 digit === 25 
// function digitFrequency(num) {
//     const frequencies = {}


//     while (num > 0) {
//         const digit = num % 10

//         frequencies[digit] = (frequencies[digit] || 0) + 1

//         num = Math.floor(num / 10)
//     }

//     console.log(frequencies)


// }

// digitFrequency(111222333)
// function automorphicNumber(num) {
//     const numTocheck = num
//     const squareOfNum = num ** 2
//     let numDigits = 0

//     while (num > 0) {
//         num = Math.floor(num / 10)
//         numDigits++
//     }

//     if (squareOfNum % (Math.pow(10, numDigits)) === numTocheck) {
//         console.log('automorphic number')
//     } else {
//         console.log('not automorphic number')
//     }

// }

// automorphicNumber(25)



// function harshadNumber(num) {
//     const numTocheck = num
//     let sum = 0
//     while (num > 0) {
//         const digit = num % 10
//         sum += digit
//         num = Math.floor(num / 10)
//     }

//     if (numTocheck % sum === 0) {
//         console.log('this is a harshad number')
//     } else {
//         console.log('not harshad')
//     }
// }

// harshadNumber(33)


///  factors of n numbers

// function factors(num) {
//     const arr = [1]
//     for (let i = 2; i <= num / 2 ; i++) {
//         if (num % i === 0) {
//             arr.push(i)

//         }
//     }
//     arr.push(num)
//     return arr

// }
// console.log(factors(15))







// var isPalindrome = function(x) {
//     const toCheck = x
//     let sum = 0
//     while(x > 0){
//         const digit = x % 10 
//         sum  = sum * 10 + digit
//         x = Math.floor(x /10)
//     }
// console.log(sum)
//     if(sum === toCheck) return true
//     else return false
// }

// console.log(isPalindrome(124))



// Roman to integer


function romanToInteger(str) {
    const romanValue = new Map()

    romanValue.set('I', 1)
    romanValue.set('V', 5)
    romanValue.set('X', 10)
    romanValue.set('L', 50)
    romanValue.set('C', 100)
    romanValue.set('D', 500)
    romanValue.set('M', 1000)


    let num = 0
    for (let i = 0; i < str.length; i++) {
        const currValue = romanValue.get(str[i])
        const nextValue = romanValue.get(str[i + 1])
        if (nextValue > currValue) {
            num += nextValue - currValue
            i++
        } else num += currValue


    }
    return num
}

console.log(romanToInteger('MCMXCIV'))


