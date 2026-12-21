//  Print All Elements of an Array Using Recursion
// Input: [1, 2, 3, 4]
// Output: 1 2 3 4
// Constraint: no loops allowed.


// function printElement(arr, i = 0) {
//     if (i >= arr.length) return 

//     console.log(arr[i])
//     printElement(arr, i + 1)
// }

// printElement([1, 2, 3, 4, 5])

// find the Sum of All Elements in an Array Using Recursion
// Input: [2, 4, 6, 8]
// Output: 20


// function findSum(arr, i = 0) {
//     if (i >= arr.length ) return 0

//     return arr[i] + findSum(arr, i + 1)

// }
// console.log(findSum([2, 4, 6, 8]))


// Check if an Array Is Sorted (Ascending) Using Recursion
// Input: [1, 2, 3, 5, 4]
// Output: false

// function isSorted(arr, i = 0) {
//     if (i >= arr.length - 1) return true
//     if (arr[i] > arr[i + 1]) return false
//     return isSorted(arr, i + 1)

// }
// console.log(isSorted([1, 2, 4, 3, 4]))


// Reverse a String Using Recursion
// Input: "hello"
// Output: "olleh"


// function reverseString(str, i = str.length - 1) {

//     if (i <= 0) return str[i]

//     return str[i] + reverseString(str, i - 1)  // o + rs(str, 3) -> l + rs(str, 2) -> l + rs(str, 1) -> e + rs(str, 0) => h

// }

// console.log(reverseString('hello'))


// function palindrome(str, toCheck = '', i = str.length - 1) {

//     if (i < 0) return toCheck === str
//     toCheck += str[i]
//     return palindrome(str, toCheck, i - 1,)

// }

// console.log(palindrome('hello'))


//  Find the Length of a String Using Recursion
// Input: "javascript"
// Output: 10


// function countCharacter(str, count = 0) {

//     if (str[count] === undefined) return count

//     return countCharacter(str, count + 1)


// }


// console.log(countCharacter('javascript'))


// Count the Number of Vowels in a String Using Recursion
// Input: "education"
// Output: 5

// function countVowels(str, count = 0, index = 0) {
//     const Vowels = ['a', 'e', 'i', 'o', 'u']
//     if (index >= str.length) return count

//     if (Vowels.includes(str[index].toLowerCase())) count++
//     return countVowels(str, count, index + 1)

// }

// console.log(countVowels('education'))


//  Find the First Occurrence of an Element in an Array Using Recursion
// Input: [5, 3, 7, 3, 9], element = 3
// Output: index 1

// function findFirstOccurence(arr, target, start = 0, end = arr.length - 1) {
//     if (start >= arr.length) return -1
//     if (arr[start] === target) return start
//     if (start >= end) return -1

//     return findFirstOccurence(arr, target, start + 1, end)

// }

// console.log(findFirstOccurence([5, 3, 7, 3, 9], 8))


//  Find the Last Occurrence of an Element in an Array Using Recursion
// Input: [5, 3, 7, 3, 9], element = 3
// Output: index 3


// function findLastOccurence(arr, target, start = arr.length - 1) {
//     if (arr[start] === target) return start
//     if (start < 0) return -1

//     return findLastOccurence(arr, target, start - 1)

// }

// console.log(findLastOccurence([5, 3, 7, 3, 9], 3))



//  Replace All Occurrences of a Character in a String Using Recursion
// Input: "banana", replace 'a' with 'x'
// Output: "bxnxnx"


// function replaceCharacter(str, target, char, index = 0, newStr = '') {
//     if (index >= str.length) return newStr

//     if (str[index] === target) {
//         newStr += 'x'
//       
//     } else {
//         newStr += str[index]
//
//     }

//      return replaceCharacter(str, target, char, index + 1, newStr)


// }

// console.log(replaceCharacter('banana', 'a', 'x'))



// function checkEven(arr, index = 0, isEven = false) {
//     if (arr.length === 0) return -1
//     if (index >= arr.length - 1) return true

//     if (arr[index] % 2 !== 0) return false

//     return checkEven(arr, index + 1)


// }

// console.log(checkEven([2, 3, 6, 8]))



// Find the Maximum Element in an Array Using Recursion
// Input: [7, 3, 9, 2, 5]
// Output: 9


// function findMaximum(arr, max = arr[0], index = 1) {

//     if (index >= arr.length) return max

//     if (arr[index] > max) max = arr[index]

//     return findMaximum(arr, max, index + 1)

// }

// console.log(findMaximum([7, 3, 9, 2, 5]))



// function twoPointer(str, start = 0, end = str.length - 1) {

//     if (start >= end) return true

//     if (str[start] !== str[end]) return false

//     return twoPointer(str, start + 1, end - 1)
// }

// console.log(twoPointer('abkcaba')) 


function reverseUsingTP(arr, start = 0, end = arr.length - 1) {

    if (start >= end) return arr

    let temp = arr[end]
    arr[end] = arr[start]
    arr[start] = temp

    return reverseUsingTP(arr, start + 1, end - 1)

}

console.log(reverseUsingTP([1, 2, 3, 4, 5]))