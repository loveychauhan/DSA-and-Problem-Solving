// Find an Element,no. of appearence, indexes, last and first appearence in an Array Using Linear Search
// Input: array = [4, 2, 7, 1, 9], element = 7
// Output: Found at index 2

// function searchEl(arr, target) {
//     const indexes = []
//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] === target) {
//             indexes.push(i)
//         }
//     }

//     if (indexes.length) return { status: 'found', indexes, appear: indexes.length }

//     return -1
// }


// console.log(searchEl([4, 2, 3, 7, 3, 3, 1, 3, 9], 3))


// Find the First Occurrence of an Element
// Input: [3, 5, 3, 7, 3], search = 3
// Output: index 0




// function searchEl(arr, target) {

//     for (let i = arr.length - 1; i >= 0; i--) {
//         if (arr[i] === target) {
//             return { status: 'found at index', index: i }
//         }
//     }

//     return -1
// }


// console.log(searchEl([4, 2, 3, 7, 1, 3, 9], 3))


// function searchObj(arr, target) {


//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i].id === target) return arr[i]
//     }

//     return -1
// }

// console.log(searchObj([
//     { id: 1, name: "A" },
//     { id: 2, name: "B" },
//     { id: 3, name: "C" },
// ], 4))


// Check If an Element Exists in a 2D Array
// Input:

// [
//   [1, 2],
//   [3, 4],
//   [5, 6]
// ]
// search = 4
// Output: Found at position (1,1)

// function search2d(arr, target) {

//     for (let i = 0; i < arr.length; i++) {
//         for (let j = 0; j < arr[i].length; j++) {
//             if (arr[i][j] === target) return `${[i, j]}`
//         }
//     }
//     return -1
// }

// console.log(search2d([
//     [1, 2],
//     [3, 4],
//     [5, 6]
// ], 3))

// Find the Minimum Value Using Linear Scan
// Input: [9, 3, 5, 1, 7]
// Output: 1



// function foundMinMax(arr) {
//     let min = arr[0]
//     let max = arr[0]
//     for (let i = 1; i < arr.length; i++) {
//         if (arr[i] < min) min = arr[i]
//         if (arr[i] > max) max = arr[i]
//     }
//     return { min, max }
// }

// console.log(foundMinMax([9, 3, 5, 1, 7]))


// Find the First Element Greater Than X
// Input: [2, 5, 9, 12, 15], X = 10
// Output: 12

// function findGreater(arr, target) {
//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] > target) return arr[i]
//     }

//     return -1
// }

// console.log(findGreater([2, 5, 9, 12, 15], 10))

// Check if Array is Strictly Increasing (Using Linear Scan)
// Input: [1, 2, 3, 5, 4]
// Output: false


// function checkIncreasing(arr) {
//     for (let i = 1; i < arr.length; i++) {
//         if (arr[i] <= arr[i - 1] ) return false
//     }
//     return true
// }

// console.log(checkIncreasing([1, 2, 3, 4, 5]))


// Find the First String That Starts With a Given Character
// Input: ["apple", "ball", "cat", "apply"], char = 'a'
// Output: "apple"


// function searchString(arr, char) {
//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i][0] === char) return arr[i]
//     }
//     return -1
// }

// console.log(searchString(["apple", "ball", "cat", "apply"], 'c'))

