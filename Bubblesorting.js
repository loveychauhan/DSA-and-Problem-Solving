//Bubble sort


// 1️⃣ Sort an Array in Ascending Order Using Bubble Sort
// Input: [5, 3, 8, 4, 2]  // [3,5,8,4,2] , [3,5,4,8,2] -> [3,5,4,2,8]
// Output: [2, 3, 4, 5, 8]

// let loopcount = 0
// function bubbleSortAsc(arr) {
//     for (let j = 0; j < arr.length - 1; j++) {
//         let swapped = false
//         for (let i = 0; i < arr.length - j - 1; i++) {
//             loopcount++
//             if (arr[i + 1] < arr[i]) {
//                 let temp = arr[i + 1]
//                 arr[i + 1] = arr[i]
//                 arr[i] = temp
//                 swapped = true
//             }

//         }
//         if (!swapped) break
//     }


//     console.log(arr)
// }
// bubbleSortAsc([2, 3, 4, 5, 8])
// console.log(loopcount)




// Sort an Array in Descending Order Using Bubble Sort
// Input: [7, 1, 5, 3, 2]
// Output: [7, 5, 3, 2, 1]


// function bubbleSortDesc(arr) {

//     for (let i = 0; i < arr.length - 1; i++) {
//         let swapped = false
//         for (let j = 0; j < arr.length - i - 1; j++) {
//             loopcount++
//             if (arr[j + 1] > arr[j]) {
//                 let temp = arr[j + 1]
//                 arr[j + 1] = arr[j]
//                 arr[j] = temp
//                 swapped = true

//             }
//         }

//         if (!swapped) break
//     }


//     return arr
// }


// bubbleSortDesc([7, 1, 5, 3, 2])


// Sort a String Alphabetically Using Bubble Sort Logic
// Input: "javascript"
// Output: "aacijprstv" (Treat string as array of characters.)


// function stringSort(str) {
//     str = str.split('')
//     let swapCount = 0
//     for (let i = 0; i < str.length - 1; i++) {
//         let swapped = false
//         for (let j = 0; j < str.length - i - 1; j++) {
//             if (str[j + 1] < str[j]) {
//                 let temp = str[j + 1]
//                 str[j + 1] = str[j]
//                 str[j] = temp
//                 swapped = true
//                 swapCount++
//             }

//         }

//         if (!swapped) break
//     }
//     console.log(swapCount)
//     return str.join('')
// }
// console.log(stringSort('javascript'))



//  Sort an Array of Objects by Age (Ascending)
// Input:

// [
//   { name: "A", age: 25 },
//   { name: "B", age: 20 },
//   { name: "C", age: 30 },
// ];
// Output: Sorted by age.


// function sortArrofObj(arr) {
//     for (let i = 0; i < arr.length - 1; i++) {
//         let swapped = false
//         for (let j = 0; j < arr.length - i - 1; j++) {
//             if (arr[j + 1].age < arr[j].age) {
//                 let temp = arr[j + 1]
//                 arr[j + 1] = arr[j]
//                 arr[j] = temp
//                 swapped = true
//             }
//         }
//         if (!swapped) break
//     }
//     return arr

// }

// console.log(sortArrofObj([
//     { name: "A", age: 25 },
//     { name: "B", age: 20 },
//     { name: "C", age: 30 },
// ])
// )

//  Sort an Array but Keep Zeros at the End (Zeros Fixed)
// Input: [3, 0, 5, 0, 2, 1]
// Output: [1, 2, 3, 5, 0, 0]


// function sortZerofixed(arr) {
//     // Input: [3, 0, 5, 0, 2, 1]
//     // Output: [1, 2, 3, 5, 0, 0]
//     let left = 0
//     for (let right = 0; right < arr.length; right++) {
//         if (arr[right] !== 0) {
//             if (right !== left) {
//                 let temp = arr[left]
//                 arr[left] = arr[right]
//                 arr[right] = temp
//             }
//             left++
//         }

//     }


//     for (let i = 0; i < left - 1; i++) {
//          let swapped = false
//         for (let j = 0; j < left - i - 1; j++) {
//             if (arr[j + 1] < arr[j]) {
//                 let temp = arr[j]
//                 arr[j] = arr[j + 1]
//                 arr[j + 1] = temp
//                  swapped = true
//             }
//         }
// if(!swapped) break
//     }
//     return arr
// }

// console.log(sortZerofixed([3, 0, 5, 0, 2, 1]))


// Sort an Array and Track How Many Comparisons Were Made
// Input: [5, 1, 4, 2, 8]

// Output:

// Sorted array
// Total comparisons


// function comparisonMade(arr) {

//     let compareCount = 0
//     for (let i = 0; i < arr.length - 1; i++) {
//         let swapped = false
//         for (let j = 0; j < arr.length - i - 1; j++) {
//             compareCount++
//             if (arr[j + 1] < arr[j]) {
//                 let temp = arr[j]
//                 arr[j] = arr[j + 1]
//                 arr[j + 1] = temp
//                 swapped = true
//             }
//         }
//         if (!swapped) break
//     }
//     return { arr, compareCount }
// }
// console.log(comparisonMade([5, 1, 4, 2, 8]))



// Sort an Array of Characters Case-Insensitive
// Input: ['b', 'A', 'd', 'C']
// Output: ['A', 'b', 'C', 'd']



// function sortCaseInsensitive(arr) {

//     for (let i = 0; i < arr.length - 1; i++) {
//         let swapped = false
//         for (let j = 0; j < arr.length - i - 1; j++) {
//             if (arr[j + 1].toLowerCase() < arr[j].toLowerCase()) {
//                 let temp = arr[j]
//                 arr[j] = arr[j + 1]
//                 arr[j + 1] = temp
//                 swapped = true
//             }
//         }
//         if (!swapped) break
//     }
//     return { arr }
// }
// console.log(sortCaseInsensitive(['b', 'A', 'd', 'C']))



// Sort a 2D Array by the First Element of Each Subarray
// Input:

// [[3, "c"], [1, "a"], [2, "b"]]
// Output:

// [[1, "a"], [2, "b"], [3, "c"]]



// function sort2DArray(arr) {

//     for (let i = 0; i < arr.length - 1; i++) {
//         let swapped = false
//         for (let j = 0; j < arr.length - i - 1; j++) {
//             if (arr[j + 1][0] < arr[j][0]) {
//                 let temp = arr[j]
//                 arr[j] = arr[j + 1]
//                 arr[j + 1] = temp
//                 swapped = true
//             }
//         }
//         if (!swapped) break
//     }
//     return { arr }
// }
// console.log(sort2DArray([[3, "c"], [1, "a"], [2, "b"]]))


//  Sort an Array in Ascending Order but Stop After K Passes
// Input: [5, 4, 3, 2, 1], K = 2
// Output: Array state after 2 bubble sort passes.

// function stopAfterK(arr, k) {
//     for (let i = 0; i < k; i++) {
//         let swapped = false
//         for (let j = 0; j < arr.length - i - 1; j++) {
//             if (arr[j + 1] < arr[j]) {
//                 let temp = arr[j + 1]
//                 arr[j + 1] = arr[j]
//                 arr[j] = temp
//                 swapped = true
//             }
//         }
//         if (!swapped) break;
//     }

//     return arr
// }

// console.log(stopAfterK([5, 4, 3, 2, 1], 2))


//  Sort Only the Even Numbers in an Array(Odd Numbers Stay in Place)
// Input: [9, 4, 2, 7, 6, 5]
// Output: [9, 2, 4, 7, 6, 5](Sort evens using bubble sort while keeping odd numbers fixed.)

function sortEven(arr) {

    const evenArr = []
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 0) evenArr.push(arr[i])
    }

    for (let i = 0; i < evenArr.length - 1; i++) {
        let swapped = false
        for (let j = 0; j < evenArr.length - i - 1; j++) {
            if (evenArr[j + 1] < evenArr[j]) {
                let temp = evenArr[j + 1]
                evenArr[j + 1] = evenArr[j]
                evenArr[j] = temp
                swapped = true
            }
        }
        if (!swapped) break
    }

    let iterator = 0
    for (let i = 0; i < arr.length; i++) {
        if (iterator < evenArr.length) {
            if (arr[i] % 2 === 0) {
                arr[i] = evenArr[iterator]
                iterator++
            }
        }

    }

    return arr
}

console.log(sortEven([8, 3, 2, 7, 4]))



//  Sort an Array of Strings by Length (Shortest to Longest)
// Input: ["hi", "javascript", "is", "fun"]
// Output: ["hi", "is", "fun", "javascript"]



// function sortArrayOfstr(arr) {
//     for (let i = 0; i < arr.length-1; i++) {
//         let swapped = false
//         for (let j = 0; j < arr.length - i - 1; j++) {
//             if (arr[j + 1].length < arr[j].length) {
//                 let temp = arr[j + 1]
//                 arr[j + 1] = arr[j]
//                 arr[j] = temp
//                 swapped = true
//             }
//         }
//         if (!swapped) break
//     }

//     return arr
// }

// console.log(sortArrayOfstr(["hi", "javascript", "is", "fun"]))