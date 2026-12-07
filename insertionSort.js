// //my Approach
// function insertionSort(arr) {


//     for (let i = 1; i < arr.length; i++) {
//         let curr = arr[i]
//         let pos = 0
//         for (let j = i; j > 0; j--) {
//             if (curr < arr[j - 1]) {
//                 arr[j] = arr[j - 1]

//             } else {
//                 pos = j
//                 break
//             }
//         }
//         arr[pos] = curr
//     }

//     return arr

// }

// console.log(insertionSort([9, 5, 6, 4, 3, 2, 1, 4, 3]))



// function insertionSort(arr) {

//     //using while Loop
//     for (let i = 1; i < arr.length; i++) {
//         let curr = arr[i]
//         let j = i
//         while (j > 0 && curr < arr[j - 1]) {
//             arr[j] = arr[j - 1]
//             j--
//         }
//         arr[j] = curr
//     }

//     return arr

// }

// console.log(insertionSort([9, 5, 6, 4, 3, 2, 1, 4, 3]))



// Sort an Array in Descending Order
// Input: [3, 8, 2, 7, 4]
// Output: [8, 7, 4, 3, 2] (Insert larger element at correct position.)


// function descSort(arr) {

//     //using while Loop
//     for (let i = 1; i < arr.length; i++) {
//         let curr = arr[i]
//         let j = i
//         while (j > 0 && curr > arr[j - 1]) {
//             arr[j] = arr[j - 1]
//             j--
//         }
//         arr[j] = curr
//     }

//     return arr

// }

// console.log(descSort([9, 5, 6, 4, 3, 2, 1, 4, 3]))



//  Insert a New Element into an Already Sorted Array (Using Insertion Logic)
// Input: Sorted: [1, 3, 5, 6], New element: 4
// Output: [1, 3, 4, 5, 6]


// function insertElement(arr, el) {
//     let index = 0
//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] > el) {
//             break;
//         }
//         index++
//     }

//     for (let i = arr.length; i >= 2; i--) {
//         arr[i] = arr[i - 1]
//     }
//     arr[index] = el

//     return { arr, index }

// }

// console.log(insertElement([1, 3, 5, 6], 4))

//  Sort an Array but Keep Odd Numbers Fixed
// Input: [9, 4, 7, 6, 3, 2]
// Output: Sort evens only, odd positions unchanged.

// function sortOddFixed(arr) {

//     const newArr = []
//     const indexes = []
//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] % 2 === 0) {
//             indexes.push(i)
//             newArr.push(arr[i])

//         }
//     }

//     for (let i = 1; i < newArr.length; i++) {
//         let curr = newArr[i]
//         let j = i
//         while (j > 0 && curr < newArr[j - 1]) {
//             newArr[j] = newArr[j - 1]
//             j--
//         }
//         newArr[j] = curr
//     }


//     let index = 0
//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] % 2 === 0) arr[i] = newArr[index++]
//     }


//     return { newArr, arr }
// }

// console.log(sortOddFixed([9, 4, 7, 6, 3, 2]))


// Sort an Array Using Insertion Sort but Print Array After Each Pass
// Input: [5, 2, 4, 6, 1]
// Output: State of array after each insertion step.



// function printArray(arr) {

//     for (let i = 1; i < arr.length; i++) {
//         let curr = arr[i]
//         let j = i
//         while (j > 0 && curr < arr[j - 1]) {
//             arr[j] = arr[j - 1]
//             j--
//         }
//         arr[j] = curr
//         console.log(arr)
//     }

//     return 0
// }


// console.log(printArray([5, 2, 4, 6, 1]))



// Find the Position Where an Element Should Be Inserted in a Sorted Array
// Input: [2, 4, 6, 8], element = 5
// Output: Index where 5 should be placed.

// function findPos(arr, el) {


//     for (let i = 0; i < arr.length; i++) {

//         if (arr[i] > el) return i


//     }
//     return 0

// }


// console.log(findPos([2, 4, 6, 8], 5))

//  Check If an Array Becomes Sorted After Inserting One Element
// Input: [1, 2, 4, 5, 3]
// Output: Yes / No ✨ Essentially simulate “one-step insertion”.


// function checkSorted(arr) {
//     if (!arr.length) return false
//     for (let i = arr.length - 1; i >= 0; i++) {
//         if (arr[i] < arr[i - 1]) return false
//         else return true
//     }

//     return true
// }

// console.log(checkSorted([1, 2, 4, 5,4]))


// Use Insertion Sort to Sort Only the Even Index Positions
// Input: [9, 1, 8, 2, 7, 3] // [8,1,9,2,7,3] // [7,1,8,2,9,3]
// Sort positions 0, 2, 4 only
// Output: Updated array.


function sortEvenIndex(arr) {

    for (let i = 1; i < arr.length; i++) {

        if (i % 2 !== 0) continue

        let curr = arr[i] // 8 // 7 
        let j = i // 2, 4 ,2 , 0 
        let prev = j - 1  // 1, 3, 2, 1 , 0 

        while (prev >= 0) {

            if (prev % 2 !== 0) {
                prev--
                continue
            }


            if (arr[prev] <= curr) break;

            arr[j] = arr[prev]
             
            j = prev
            prev--

        }

        arr[j] = curr

    }


    return arr

}


console.log(sortEvenIndex([9, 1, 8, 2, 7, 3]))