
// print all the values of Object
// {
//     a: 1,
//         b: {
//         c: 2,
//             d: {
//             e: 3,
//                 f: {
//                 g: 'Hi'
//             }
//         }
//     }
// }

// function printElement(obj) {

//     for (const value of Object.values(obj)) {
//         if (value !== null && typeof (value) === 'object') printElement(value)
//         else console.log(value)
//     }


// }


// printElement({
//     a: undefined,
//     x: {},
//     c: null,
//     b: {
//         c: 2,
//         d: {
//             e: 3,
//             f: {
//                 g: 'Hi'
//             }
//         }
//     }
// })



//  Count Total Number of Keys in a Nested Object

// {
//   a: 1,
//   b: {
//     c: 2,
//     d: {
//       e: 3,
//       f: 4
//     }
//   }
// }



// function totalKeys(obj) {
//     let count = 0
//     for (const value of Object.values(obj)) {
//         count++
//         if (value !== null && typeof (value) === 'object') count += totalKeys(value)

//     }

//     return count
// }

// console.log(totalKeys({
//     a: 1,
//     x: {},
//     b: {
//         c: 2
//     },
//     d: {
//         e: 3
//     },

// }))



//  Find the Sum of All Numeric Values in a Nested Object
// Input:
// {
//   x: 10,
//   y: {
//     z: 5,
//     w: {
//       k: 15
//     }
//   }
// }



// function sumOfNumeric(obj) {
//     let sum = 0
//     for (const value of Object.values(obj)) {
//         if (typeof (value) === 'number') sum += value
//         else sum += sumOfNumeric(value)
//     }

//     return sum
// }


// console.log(sumOfNumeric(
//     {
//         x: 10,
//         y: {
//             z: 5,
//             w: {
//                 k: 15
//             },
//             a: 10
//         }
//     }))


// printAllKyes
// {
//     a: {
//         b: {
//             c: 1;
//         }
//     }
// }


// function printAllKyes(obj) {
//     for (const key of Object.keys(obj)) {
//         console.log(key)
//         if (typeof (obj[key]) === 'object' && obj[key] !== null) printAllKyes(obj[key])
//     }
// }


// printAllKyes({
//     a: {
//         b: {
//             c: 1
//         }
//     },
//     x: 9,
//     y: {}
// })


// Convert All String Values to Uppercase in a Nested Object
// {
//   name: "john",
//   details: {
//     city: "mumbai",
//     role: "dev"
//   }
// }

// function convertStringToUpperCase(obj, newObj = obj) {

//     for (const [key, value] of Object.entries(newObj)) {
//         if (typeof (value) === 'string') newObj[key] = value.toUpperCase()
//         if (typeof (value) === 'object' && Object.values(value).length > 0) convertStringToUpperCase(obj, value)
//     }


//     return obj
// }

// console.log(convertStringToUpperCase({
//     name: "john",
//     details: {
//         city: "mumbai",
//         role: "dev"
//     },
//     job:"software Engg"
// }))



// Count How Many Times a Key Appears in a Nested Object
// Input:
// {
//   a: 1,
//   b: {
//     a: 2,
//     c: {
//       a: 3
//     }
//   }
// }


// function searchKey(obj, target, count = 0) {
//     for (const [key, value] of Object.entries(obj)) {
//         if (key === target) count++
//         if (typeof (value) === 'object' && value !== null) count += searchKey(value, target)
//     }

//     return count
// }

// console.log(searchKey({
//     a: 1,
//     b: {
//         a: 2,
//         c: {
//             a: 3
//         }
//     },
//     x: {
//         a: 0
//     }
// }, 'a'))


//  Check If a Value Exists in a Nested Object
// Input:
// {
//   name: "A",
//   info: {
//     age: 25,
//     address: {
//       city: "Delhi"
//     }
//   }
// }


// function checkExists(obj, target) {
//     for (const value of Object.values(obj)) {
//         if (value === target) {
//             return true
//         }
//         if (typeof (value) === 'object' && value !== null) {
//             const result = checkExists(value, target)
//             if (result === true) return true
//         }
//     }

//     return false
// }

// const obj = {
//     a: {
//         x: 10
//     },
//     b: {
//         y: 20
//     }
// }

// console.log(checkExists(obj, 20))



//  Replace a Value in a Nested Object Using Recursion
// {
//   name: "A",
//   info: {
//     age: 25,
//     address: {
//       city: "Delhi"
//     }
//   }
// }

// function replaceValue(obj, target, replacer, newObj = obj) {
//     for (const [key, value] of Object.entries(newObj)) {
//         if (value === target) {
//             newObj[key] = replacer
//         }
//         if (typeof (value) === 'object' && value !== null) replaceValue(obj, target, replacer, value)
//     }

//     return obj
// }


// console.log(replaceValue({
//     name: "A",
//     info: {
//         age: 25,
//         address: {
//             city: "Delhi"
//         }
//     },
//     job: "soft engg"
// }, 'soft engg', 'MERN DEV'))



//  Count Total Number of Objects Inside a Nested Structure
// {
//   a: {},
//   b: {
//     c: {},
//     d: {
//       e: {},
//       f: 5
//     }
//   }
// }

// function totalObject(obj, count = 0) {
//     for (const value of Object.values(obj)) {

//         if (typeof (value) === 'object' && value !== null) {
//             count++
//             if (Object.values(value).length > 0) count += totalObject(value)

//         }

//     }
//     return count
// }
// console.log(totalObject({
//     a: {},
//     b: {
//         c: {},
//         d: {
//             e: {},
//             f: 5
//         },
//         g: {}
//     },
//     h: {
//         greet: "hey"
//     }
// }))



// Find the Path to a Given Key in a Nested Object
// Input: Find path to key "e"
// Output: "b.d.e"

function findPath(obj, target, str = '') {

    for (const [key, value] of Object.entries(obj)) {

        const currentPath = str ? `${str}.${key}` : key

        if (key === target) return currentPath
        if (value !== null && typeof value === 'object') {
            const result = findPath(value, target, currentPath)
            if (result !== null) return result
        }

    }

    return null
}


console.log(findPath({
    a: {},
    b: {
        c: {},
        d: {
            e: {},
            f: 5
        }
    }
}, 'e'))


//  Find the Maximum Numeric Value in a Nested Object
// Input:
// {
//   a: 4,
//   b: {
//     c: 9,
//     d: {
//       e: 2
//     }
//   }
// }


// function findMax(obj) {
//     let max = Object.values(obj)[0]
//     for (const value of Object.values(obj)) {
//         if (typeof (value) === 'number') {
//             if (value > max) max = value
//         }
//         if (typeof (value) === 'object' && value !== null) {
//             const result = findMax(value)
//             if (result > max) max = result
//         }
//     }

//     return max

// }
// const obj = {
//     a: 100,
//     b: {
//         c: 20
//     },
//     d: 30
// }

// console.log(findMax(
//     obj
// ))


// Find the Depth of a Nested Object
// Input:
// {
//   a: {
//     b: {
//       c: {
//         d: 1;
//       }
//     }
//   }
// }

// function findDepth(obj, depth = 0) {
//     let maxDepth = 0
//     for (const key of Object.keys(obj)) {
//         if (obj[key] !== null && typeof obj[key] === 'object') depth = findDepth(obj[key], depth + 1)
//     }
//     if (depth > maxDepth) maxDepth = depth
//     return maxDepth
// }

// console.log(findDepth({
//     a: {
//         b: {
//             c: {
//                 d: 1
//             }
//         }
//     },
//     b: {
//         c: {
//             d: {}
//         }
//     }

// }))