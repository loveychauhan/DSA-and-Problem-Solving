//  Sort an Array in Ascending Order Using Selection Sort
// Input: [7, 2, 9, 4, 1]
// Output: [1, 2, 4, 7, 9]

// function ascSorting(arr) {
//     let loopcount = 0
//     for (let i = 0; i < arr.length; i++) {
//         let min = i
//         for (let j = i + 1; j < arr.length; j++) {
//             loopcount++
//             if (arr[j] < arr[min]) {
//                 min = j
//             }

//         }
//         if (arr[i] !== arr[min]) {
//             let temp = arr[min]
//             arr[min] = arr[i]
//             arr[i] = temp
//         }
//     }

//     return { arr, loopcount }
// }

// console.log(ascSorting([7, 2, 9, 4, 1]))

// Sort an Array in Descending Order
// Input: [3, 8, 5, 2, 9]
// Output: [9, 8, 5, 3, 2]

// function descSorting(arr) {
//     let loopcount = 0
//     for (let i = 0; i < arr.length; i++) {
//         let max = i
//         for (let j = i + 1; j < arr.length; j++) {
//             loopcount++
//             if (arr[j] > arr[max]) {
//                 max = j
//             }

//         }
//         if (arr[i] !== arr[max]) {
//             let temp = arr[max]
//             arr[max] = arr[i]
//             arr[i] = temp
//         }
//     }

//     return { arr, loopcount }
// }

// console.log(descSorting([3, 8, 5, 2, 9]))



// Find the Kth Smallest Element Using Selection Logic
// Input: [9, 4, 7, 1, 3], K = 3
// Output: 4

// function KthSmallest(arr, k) {
//     let loopcount = 0
//     for (let i = 0; i < k ; i++) {
//         let min = i
//         for (let j = i + 1; j < arr.length; j++) {
//             loopcount++
//             if (arr[j] < arr[min]) {
//                 min = j
//             }

//         }
//         if (arr[i] !== arr[min]) {
//             let temp = arr[min]
//             arr[min] = arr[i]
//             arr[i] = temp
//         }
//     }

//     return { elememt: arr[k - 1], loopcount, arr }
// }

// console.log(KthSmallest([9, 4, 7, 1, 3], 3))


//  Selection Sort but Track Index of Minimum for Each Pass
// Input: [4, 2, 5, 3, 1]
// Output:
// Pass 1 → min index = 4
// Pass 2 → min index = 3


// function trackMinIndex(arr) {
//     let loopcount = 0
//     for (let i = 0; i < arr.length - 1; i++) {
//         let min = i
//         for (let j = i + 1; j < arr.length; j++) {
//             loopcount++
//             if (arr[j] < arr[min]) {
//                 min = j
//             }

//         }
//         if (arr[i] !== arr[min]) {
//             let temp = arr[min]
//             arr[min] = arr[i]
//             arr[i] = temp
//         }
//         console.log(`pass ${i + 1} => min Index : ${min}`)
//     }
// }

// trackMinIndex([4, 2, 5, 3, 1])


//  Sort an Array of Objects by Name
// Input:

// [{ name: "Charlie" }, { name: "Alice" }, { name: "Bob" }];
// Output: Sorted alphabetically by name.

// function sortName(arr) {

//     for (let i = 0; i < arr.length; i++) {
//         let min = i
//         for (let j = i; j < arr.length; j++) {
//             if (arr[j].name.toLowerCase() < arr[min].name.toLowerCase()) {
//                 min = j
//             }
//         }
//         if (min !== i) {
//             let temp = arr[min]
//             arr[min] = arr[i]
//             arr[i] = temp
//         }

//     }

//     return arr
// }

// console.log((sortName([{ name: "Charlie" }, { name: "Alice" }, { name: "Bob" }])))


// Find the K Largest Elements Without Full Sorting
// Input: [5, 1, 9, 3, 7], K = 2
// Output: [9, 7] (Stop early once top K elements are placed.)

// function KthLargest(arr, k) {

//     for (let i = 0; i < k; i++) {
//         let max = i
//         for (let j = i; j < arr.length; j++) {
//             if (arr[j] > arr[max]) {
//                 max = j
//             }
//         }
//         if (max !== i) {
//             let temp = arr[max]
//             arr[max] = arr[i]
//             arr[i] = temp
//         }

//     }

//     return { element: arr[k - 1], arr }
// }

// console.log((KthLargest([5, 1, 9, 3, 7], 3)))



// Sort a 2D Array by Second Element in Each Subarray
// Input: [[3, 9], [1, 4], [2, 5]]
// Output: Sorted by second values → [[1,4], [2,5], [3,9]]



// function sort2D(arr) {
//     let minCount = 0
//     for (let i = 0; i < arr.length; i++) {
//         let min = i
//         for (let j = i; j < arr.length; j++) {
//             if (arr[j] < arr[min]) {
//                 min = j
//                 minCount++
//             }
//         }
//         if (min !== i) {
//             let temp = arr[min]
//             arr[min] = arr[i]
//             arr[i] = temp
//         }

//     }

//     return { arr, minCount }
// }

// console.log((sort2D([8, 3, 5, 2, 6])))


// Sort Only Elements at Even Indexes
// Input: [9, 4, 7, 6, 3, 2]
// Even index elements: 9, 7, 3
// Output: Sort only these positions using selection logic.


// function sortEven(arr) {
//     const evenIndex = []
//     const evenSort = []

//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] % 2 === 0) {
//             evenSort.push(arr[i])
//             evenIndex.push(i)
//         }
//     }

//     for (let i = 0; i < evenSort.length - 1; i++) {
//         let min = i
//         for (let j = i; j < evenSort.length; j++) {
//             if (evenSort[j] < evenSort[min]) min = j
//         }

//         if (min !== i) {
//             let temp = evenSort[min]
//             evenSort[min] = evenSort[i]
//             evenSort[i] = temp
//         }
//     }

//     for (let i = 0; i < evenSort.length; i++) {
//         arr[evenIndex[i]] = evenSort[i]
//     }
//     return arr
// }

// console.log(sortEven([9, 4, 7, 6, 3, 2]))


//  Sort an Array of Characters by ASCII Value
// Input: ['d', 'A', 'c', 'B']
// Output: Sorted by ASCII: ['A', 'B', 'c', 'd']


function sortASCII(arr) {

    for (let i = 0; i < arr.length - 1; i++) {
        let min = i
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[j].charCodeAt() < arr[min].charCodeAt()) min = j
        }


        if (min !== i) {
            let temp = arr[min]
            arr[min] = arr[i]
            arr[i] = temp
        }
    }

    return arr
}


console.log(sortASCII(['a', 'A', 'c', 'B']))