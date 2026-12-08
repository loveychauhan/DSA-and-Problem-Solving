//binary Search


// function binarySearch(arr, target) {
//     let start = 0
//     let end = arr.length - 1

//     while (start <= end) {
//         let mid = Math.floor((start + end) / 2)

//         if (arr[mid] === target) {
//             return `Found at index ${mid}`
//         }

//         if (arr[mid] < target) end = mid - 1
//         else start = mid + 1
//     }

//     return -1
// }

// console.log(binarySearch([9, 7, 5, 3, 1], 7))



//  Find the First Occurrence of a Repeated Number
// Input: [2, 4, 4, 4, 9, 11], search = 4
// Output: index 1


// function firstOccurence(arr, target) {
//     let start = 0
//     let end = arr.length - 1
//     let firstIndex = -1
//     while (start <= end) {
//         let mid = Math.floor((start + end) / 2)
//         if (arr[mid] === target) firstIndex = mid

//         if (arr[mid] < target) start = mid + 1
//         else end = mid - 1

//     }

//     return firstIndex
// }

// console.log(firstOccurence([2, 4, 4, 4, 9, 11], 4))


// function lastOccurence(arr, target) {
//     let start = 0
//     let end = arr.length - 1
//     let lastIndex = -1
//     while (start <= end) {
//         let mid = Math.floor((start + end) / 2)
//         if (arr[mid] === target) {
//             lastIndex = mid
//         }

//         if (arr[mid] <= target) start = mid + 1
//         else end = mid - 1

//     }

//     return lastIndex
// }

// console.log(lastOccurence([2, 4, 4, 4, 9, 11], 4))


//  Find the Smallest Element Greater Than a Given Value
// Input: [3, 5, 8, 12, 17], search = 10
// Output: 12


// function findTheSmaller(arr, target) {
//     let start = 0
//     let end = arr.length - 1
//     let smaller = -1
//     while (start <= end) {
//         let mid = Math.floor((start + end) / 2)

//         if (arr[mid] < target) {
//             smaller = arr[mid]
//             start = mid + 1
//         } else end = mid - 1

//     }

//     return smaller
// }


// console.log(findTheSmaller([3, 5, 8, 10, 10, 12, 17], 10))






//  Find the Smallest Element Greater Than a Given Value
// Input: [3, 5, 8, 12, 17], search = 10
// Output: 12

// function findTheGreater(arr, target) {
//     let start = 0
//     let end = arr.length - 1
//     let greater = -1
//     while (start <= end) {
//         let mid = Math.floor((start + end) / 2)
//         console.log(mid)
//         if (arr[mid] > target) greater = arr[mid]

//         if (arr[mid] <= target) start = mid + 1
//         else end = mid - 1

//     }

//     return greater
// }


// console.log(findTheGreater([3, 5, 8, 10, 11, 12, 17], 10))



//  Check If a Number Is a Perfect Square Using Binary Search
// Input: N = 36
// Output: true
// For N = 37 → false.


function isPerfectSquare(num) {
    if (num < 0) return false
    let start = 0
    let end = num
    while (start <= end) {
        const mid = Math.floor((start + end) / 2)
        console.log(mid)
        const square = mid * mid

        if (square === num) return true

        if (square < num) start = mid + 1
        else end = mid - 1
    }

    return false

}

console.log(isPerfectSquare(36))


// Find the Peak Element in a Mountain Array (Binary Search Variant)
// Input: [1, 3, 5, 7, 6, 4, 2]
// Output: Peak = 7 at index 3


// function findPeakElement(arr) {
//     if (arr.length % 2 === 0) return `not mountain Array`

//     let left = 0
//     let right = arr.length - 1

//     const mid = ((left + right) / 2)


//     return `peak = ${arr[mid]} at index ${mid}`
// }


// console.log(findPeakElement([1, 3, 5, 7, 4, 2]))


// Binary Search in a Descending Sorted Array
// Input: [100, 90, 70, 40, 10], search = 70
// Output: index 2

function firstOccurence(arr, target) {
    let start = 0
    let end = arr.length - 1
    let index = -1

    while (start <= end) {
        const mid = Math.floor((start + end) / 2)

        if (arr[mid] === target) index = mid
        if (arr[mid] < target) start = mid + 1
        else end = mid - 1

    }

    return index

}


function lastOccurence(arr, target) {
    let start = 0
    let end = arr.length - 1
    let index = -1

    while (start <= end) {
        const mid = Math.floor((start + end) / 2)
        if (arr[mid] === target) index = mid
        if (arr[mid] <= target) start = mid + 1
        else end = mid - 1
    }

    return index
}

function countOccurecnce(arr, target) {

    const firstIndex = firstOccurence(arr, target)
    const lastIndex = lastOccurence(arr, target)

    return lastIndex - firstIndex + 1
}
// console.log(countOccurecnce([1, 2, 2, 2, 3, 4], 2))



//  Search for a Character in a Sorted String Using Binary Search
// Input: "aabbccddeefg", search = 'e'
// Output: index 8 (first occurrence)


// function searchCharacter(str, char) {
//     str = str.split('')
//     let start = 0
//     let end = str.length - 1

//     let index = -1
//     while (start <= end) {
//         const mid = Math.floor((start + end) / 2)
//         if (str[mid] === char) index = mid
//         if (str[mid] >= char) end = mid - 1
//         else start = mid + 1
//     }

//     return index

// }

// console.log(searchCharacter("aabbccddeefg", 'd'))


//  Find the Index Where an Element Should Be Inserted (Lower Bound)
// Input: [1, 3, 5, 7], element = 4
// Output: Insert at index 2


// function findTheIndex(arr, target) {
//     let start = 0
//     let end = arr.length - 1
//     let index = 0
//     while (start <= end) {
//         const mid = Math.floor((start + end) / 2)
//         if (arr[mid] <= target) {
//             start = mid + 1
//             index = mid + 1
//         } else {
//             end = mid - 1
//         }


//     }

//     return index
// }

// console.log(findTheIndex([1, 3, 5, 7], 6))