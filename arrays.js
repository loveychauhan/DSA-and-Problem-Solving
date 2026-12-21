// Problem: Find the maximum sum of any 3 consecutive elements.



// function sumOf3consecutives(arr) {
//     const k = 3
//     if (k <= 0 || k > arr.length) return null;

//     let windowSum = 0
//     for (let i = 0; i < k; i++) {
//         windowSum += arr[i]

//     }

//     let maxSum = windowSum;

//     for (let i = k; i < arr.length; i++) {
//         windowSum -= arr[i - k]
//         windowSum += arr[k]

//         if (windowSum > maxSum) {
//             maxSum = windowSum
//         }
//     }

//     return maxSum
// }
// const arr = [2, 1, 5, 1, 3, 2]
// console.log(sumOf3consecutives(arr))



//  Find the Maximum and Minimum Element
// Input: [10, 25, 3, 18]
// Output: Max = 25, Min = 3


// function minMax(arr) {
//     let min = arr[0] // 10 , 10 , 3 , 3
//     let max = arr[0]  // 10, 25, 25 , 25

//     for (let i = 1; i < arr.length; i++) { // 0, 1 , 2
//         if (min > arr[i]) min = arr[i]
//         if (max < arr[i]) max = arr[i]
//     }

//     return { min, max }
// }


// console.log(minMax([10, 25, 3, 18]))



//  Reverse an Array (Manual Method Only)
// Input: [1, 2, 3, 4, 5]

// Output: [5, 4, 3, 2, 1]

// ✨ Two pointer technique, no reverse().


// function reverse(arr) {

//     const revArr = []


//     for (let i = arr.length - 1; i >= 0; i--) {
//         revArr.push(arr[i])
//     }
//     return revArr
// }

// console.log(reverse([1, 2, 3, 4, 5]))


// Check if an Array is Sorted (Ascending)
// Input: [1, 2, 3, 4, 5]
// Output: Sorted




//MY apporach
// function isSorted(arr) {
//     for (let i = 0; i < arr.length - 1; i++) { // 0, 1, 2 , 3
//         let next = i + 1
//         if (!(arr[i] < arr[next])) return false

//     }

//     return true
// }
// console.log(isSorted([1, 2, 0, 4, 5]))



//Two Pointer

// function isSorted(arr) {
//     let left = 0
//     let right = arr.length - 1

//     while (left < right) {
//         // if (!(arr[left] < arr[left + 1]) || !(arr[right] > arr[right - 1])) return false

//         if (arr[left] >= arr[left + 1]) return false
//         if (arr[right] <= arr[right - 1]) return false

//         left++
//         right--
//     }

//     return true

// }

// console.log(isSorted([1, 0, 3, 4, 5]))



// Remove All Duplicates From an Array (Use filter method)
// Input: [1, 2, 2, 3, 3, 4]
// Output: [1, 2, 3, 4]


// function removeDuplicate(arr) {

//     const seen = new Set()

//     return arr.filter((item) => {
//         if (seen.has(item)) return false
//         seen.add(item)
//         return true
//     })
// }




// console.log(removeDuplicate([1, 1, 9, 3, 4, 0, 3, 4, 5]))



// reverse array  two pointer


// function reverse(arr) {

//     let left = 0
//     let right = arr.length - 1

//     while (left < right) {
//         const temp = arr[left]
//         arr[left] = arr[right]
//         arr[right] = temp

//         left++
//         right--
//     }


//     return arr


// }

// console.log(reverse([1, 2, 3, 4, 5]))


//  Merge Two Arrays Without Using concat or spread
// Input: [1, 2, 3] and [4, 5]
// Output: [1, 2, 3, 4, 5]


// function mergeArray(arr1, arr2) {
//     const length = arr1.length + arr2.length
//     const newArr = [] // [1,2,3]

//     for (let i = 0; i < arr1.length; i++) {
//         newArr.push(arr1[i])

//     }

//     for (let i = 0; i < arr2.length; i++) {
//         newArr.push(arr2[i])
//     }


//     return newArr
// }


// console.log(mergeArray([1, 2, 3], [4, 5]))




//  Find the Second Largest Element
// Input: [10, 20, 4, 45, 99,50]
// Output: 45


// function secondLargestnumber(arr) {
//     let secondLargest = -Infinity // 1, 4,
//     let LargestNum = arr[0]  // 20
//     let thirdLargest = -Infinity //4 ,

//     for (let i = 1; i < arr.length; i++) {
//         if (arr[i] > LargestNum) {
//             secondLargest = LargestNum
//             LargestNum = arr[i]
//         } else if (arr[i] > secondLargest && arr[i] < LargestNum) secondLargest = arr[i]

//     }


//     return { secondLargest, LargestNum }
// }


// console.log(secondLargestnumber([1, 20, 4, 45, 99, 50]))



//  Rotate an Array to the Right by K Steps
// Input: [1, 2, 3, 4, 5], K = 2
// Output: [4, 5, 1, 2, 3]


// function rotateArray(arr, k) {
//     if (k <= 0 || k >= arr.length) return arr
//     const rotatedArray = []
//     const length = arr.length
//     for (let i = length - k; i < length; i++) {
//         rotatedArray.push(arr[i])
//     }

//     for (let i = 0; i < length - k; i++) {
//         rotatedArray.push(arr[i])
//     }
//     return rotatedArray
// }




// function rotateArray(arr, k) {
//     let left = 0
//     let right = arr.length - k

//     while (left < right) {

//         const temp = arr[left]
//         arr[left] = arr[right]
//         arr[right] = temp
//         left++
//         right--
//     }

//     return arr

// }
// console.log(rotateArray([1, 2, 3, 4, 5], 2))



// // 3️⃣ Check if Two Arrays Are Equal(Same Order)
// // Input: [1, 2, 3] vs[1, 2, 3]
// // Output: Equal



// function isArrayEqual(arr1, arr2) {
//     if (arr1.length !== arr2.length) return false
//     for (let i = 0; i < arr1.length; i++) {

//         if (arr1[i] !== arr2[i]) return false

//     }
//     return true

// }

// console.log(isArrayEqual([1, 5, 3], [1, 2, 3]))



//  Count Even and Odd Numbers in an Array
// Input: [2, 5, 7, 8, 10]
// Output: Even = 3, Odd = 2


// function evenOdd(arr) {
//     let even = 0
//     let odd = 0

//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] % 2 === 0) even++
//         else odd++
//     }

//     return { even, odd }
// }

// console.log(evenOdd([2, 5, 7, 8, 10]))


// Find All Unique Pairs Whose Sum Equals a Target
// Input: [1, 2, 3, 4, 5], target = 6
// Output: (1,5), (2,4)


// function uniquePair(arr, target) {
//     const pairs = []

//     for (let i = 0; i < arr.length; i++) {
//         for (let j = i + 1; j < arr.length; j++) {
//             if (arr[i] + arr[j] === target) {
//                 pairs.push([arr[i], arr[j]])
//             }
//         }
//     }
//     return { pairs }
// }

// console.log(uniquePair([1, 1, 2, 3, 3, 4, 5, 5], 6))



//2 pointers


// function uniquePair(arr, target) {
//     let left = 0
//     let right = arr.length - 1
//     const pairs = []
//     while (left < right) {
//         let sum = arr[left] + arr[right]
//         if(sum < target)
//         left++
//         right--
//     }

//     return pairs
// }
// console.log(uniquePair([1, 2, 3, 4, 5], 6))




//  Left Shift an Array by One Position
// Input: [1, 2, 3, 4]
// Output: [2, 3, 4, 1] ✨ Manual shifting, moving first element to end.




// function leftShift(arr) {

//     for (let i = 0; i < arr.length - 1; i++) {
//         let temp = arr[i]
//         arr[i] = arr[i + 1]
//         arr[i + 1] = temp

//     }


//     return arr
// }

// console.log(leftShift([1, 2, 3, 4]))


//  Count How Many Times an Element Appears in an Array
// Input: array = [1, 4, 4, 4, 2], element = 4
// Output: 3


// function countElement(arr, target) {


//     let left = 0
//     let right = arr.length - 1
//     let count = 0
//     while (left <= right) {
//         if (left === right && arr[left] === target) {
//             count++
//             return count
//         }
//         if (arr[left] === target) count++
//         if (arr[right] === target) count++

//         left++
//         right--
//     }

//     return count

// }
// console.log(countElement([1, 4, 4, 4, 2], 4))



// Find Missing Number from Range 1 to N
// Input: [1, 5, 2, 4]
// Output: 3


// function findMissingNumber(arr) {
//     const seen = new Set()
//     let max = arr[0]
//     let missing = -1
//     for (let i = 0; i < arr.length; i++) {
//         seen.add(arr[i])
//         if (arr[i] > max) max = arr[i]
//     }

//     for (let i = 1; i < max; i++) {
//         if (!seen.has(i)) missing = i
//     }
//     return { missing }
// }

// console.log(findMissingNumber([1, 5, 3, 4, 6]))



// function findMissingNumber(arr) {

//     const lengthOfN = arr.length + 1
//     let sum = 0
//     for (let i = 0; i < arr.length; i++) {
//         sum = sum + arr[i]
//     }
//     let expectedSum = (lengthOfN * (lengthOfN + 1)) / 2
//     let missingNumber = expectedSum - sum
//     return { missingNumber }


// }

// console.log(findMissingNumber([1, 5, 3, 4, 6]))




// Move All Zeroes to End (Stable, O(n))
// Input: [0, 1, 0, 3, 12]
// Output: [1, 3, 12, 0, 0]


// function moveZeros(arr) {
//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] === 0) {
//             for (let j = i; j < arr.length - 1; j++) {
//                 let temp = arr[j]
//                 arr[j] = arr[j + 1]
//                 arr[j + 1] = temp
//             }


//         }
//     }

//     return arr
// }




// // Input: [0, 1, 0, 3, 12]

// function moveZeros(arr) {

//     let left = 0  // 0,1,2,3

//     for (let right = 0; right < arr.length; right++) { // 0, 1, 2, 3, 4

//         if (arr[right] !== 0) {
//             if (right !== left) {
//                 let temp = arr[left]
//                 arr[left] = arr[right]
//                 arr[right] = temp
//             }
//             left++

//         }

//     }

//     return arr

// }
// console.log(moveZeros([0, 1, 0, 3, 12]))   // [1,0,0,3,12], [1,3,0,0,12], [1,3,12,0,0]



//  Find the First Repeating Element in an Array
// Input: [10, 5, 3, 4, 3, 5, 6]
// Output: 5


//My approach
// function firstRepeating(arr) {
//     const freq = {}
//     for (let i = 0; i < arr.length; i++) {
//         freq[arr[i]] = (freq[arr[i]] || 0) + 1
//     }

//     for (let i = 0; i < arr.length; i++) {
//         if (freq[arr[i]] > 1) return arr[i]
//     }

//     return -1
// }



// backward Traverse
// function firstRepeating(arr) {
//     const seen = new Set()
//     let repeating = -1
//     for (let i = arr.length - 1; i >= 0; i--) {
//         if (seen.has(arr[i])) {
//             repeating = arr[i]
//         }
//         seen.add(arr[i])
//     }

//     return repeating
// }

// console.log(firstRepeating([10, 5, 3, 4, 3, 5, 6]))



// Maximum Subarray Sum (Kadane’s Algorithm – O(n))
// Input: [-2, 1, -3, 4, -1, 2, 1, -5, 4]
// Output: 6


// function maxSubArraysum(arr) {
//     const len = arr.length
//     let sum = -Infinity

//     for (i = 0; i < len; i++) {
//         let temp = 0
//         for (let j = i; j < len; j++) {
//             temp += arr[j]
//             console.log(temp)
//             if (temp > sum) sum = temp
//         }
//     }

//     return sum
// }


// console.log(maxSubArraysum([-2, 1, -3, 4, -1, 2, 1, -5, 4]))



// Find the Longest Subarray with Sum = K (Optimized)
// Input: [1, 2, 3, 4, 5], K = 9
// Output: [2, 3, 4]                    


// function longestSubArr(arr, target) {
//     const len = arr.length
//     let maxLength = 0 //3
//     let startIndex = 0  // 1
//     for (let i = 0; i < len; i++) {
//         let temp = 0
//         let currentLength = 0
//         for (let j = i; j < len; j++) {
//             temp += arr[j]
//             if (temp === target) {
//                 currentLength = j - i + 1
//                 if (currentLength > maxLength) {
//                     startIndex = i
//                     maxLength = currentLength
//                 }

//             }
//         }

//     }

//     return arr.slice(startIndex, maxLength + startIndex)

// }
// console.log(longestSubArr([1, 7, 2, 3, 4, 5], 9))


// const map = new Map()
// const seen = new Set()

// console.log(map.)
// console.log(seen)



//          Problem                     	                                Objective                                           Optimal approach
// Maximum subarray sum	                                Find the greatest possible sum	                            Kadane's algorithm
// Longest subarray with sum K	                        Find the longest subarray with an exact sum	                Sliding window (non-negative numbers)
// Longest subarray with sum K, including negatives	    Find the longest subarray with an exact sum	                Prefix sum + Hash map



// kadane's Algorithm


// function maxSubArray(arr) {

//     let currentStart = 0
//     let bestStart = 0
//     let bestEnd = 0
//     let maxSum = arr[0]
//     let currentSum = arr[0]

//     for (let i = 1; i < arr.length; i++) {

//         if (currentSum < 0) {
//             currentSum = arr[i]
//             currentStart = i
//         } else {
//             currentSum += arr[i]
//         }


//         if (currentSum > maxSum) {
//             maxSum = currentSum
//             bestEnd = i
//             bestStart = currentStart
//         }


//     }

//     return arr.slice(bestStart, bestEnd + 1)
// }


// console.log(maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4]))



// Find the Length of the Longest Subarray with No Repeating Elements
// Input: [1,2,3,1,2,3,4]
// Output: 4

// function longestSubarrayLength(arr) {

//     let left = 0
//     let right = left
//     let maxLength = 0
//     const seen = new Set()
//     while (right < arr.length) {
//         while (seen.has(arr[right])) {
//             seen.delete(arr[left])
//             left++
//         }
//         seen.add(arr[right])
//         right++
//         if (seen.size > maxLength) maxLength = seen.size

//     }
//     return maxLength

// }

// console.log(longestSubarrayLength([1, 2, 3, 1, 2, 3, 4]))


// Find the Longest Increasing Subarray (Continuous)
// Input: [1, 2, 2, 3, 4, 5]
// Output: Length = 4, SubArray = [2, 3, 4, 5]


// function longestIncreasingSubarray(arr) {
//     if (arr.length === 0) {
//         return { subArr: [], length: 0 }
//     }

//     let currentStart = 0
//     let bestStart = 0
//     let maxLength = 1

//     for (let i = 1; i < arr.length; i++) {

//         if (arr[i] <= arr[i - 1]) {
//             currentStart = i
//         }

//         const currentLength = i - currentStart + 1

//         if (currentLength > maxLength) maxLength = currentLength
//         // If currentLength is greater than maxLength,
//         bestStart = cu
//     }

//     return {
//         subArr: arr.slice(bestStart, bestStart + maxLength),
//         length: maxLength
//     }
// }


// console.log(longestIncreasingSubarray([1, 2, 3, 4, 2, 3]))

//brute Force
// function twoSum(nums, target) {
//     const indArr = []
//     for (let i = 0; i < nums.length; i++) {
//         for (let j = i + 1; j < nums.length; j++) {
//             if (nums[i] + nums[j] === target) {
//                 indArr.push(i, j)
//                 return indArr
//             }
//         }
//     }

//     return indArr
// }


// console.log(twoSum([2, 5, 5, 11], 10))



// //maps
// function twoSum(nums, target) {
//     const seen = new Map()
//     for (let i = 0; i < nums.length; i++) {
//         const need = target - nums[i]
//         if (seen.has(need)) {
//             return [seen.get(need), i]
//         }

//         seen.set(nums[i], i)
//     }

//     return []
// }


// console.log(twoSum([2, 5, 5, 15], 10))


