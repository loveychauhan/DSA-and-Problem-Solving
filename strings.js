//  Reverse a String (Manual Method Only)
// Input: "javascript"
// Output: "tpircsavaj" ✨ Use a loop — no .reverse().

// function reverseString(str) {

//     let revStr = ''
//     const strLength = str.length
//     for (let i = strLength - 1; i >= 0; i--) {
//         revStr += str[i]
//     }
//     console.log(revStr)
// }

// reverseString('javascript')


//  Check if a String is a Palindrome
// Input: "racecar"
// Output: Palindrome ✨ Compare characters from both ends using two-pointer logic.


// function checkPalindrome(str) {
//     let leftIndex = 0
//     let rightIndex = str.length - 1
//     while (leftIndex < rightIndex) {
//         if (str[leftIndex] !== str[rightIndex]) return false
//         leftIndex++
//         rightIndex--
//     }
//     return true
// }

// console.log(checkPalindrome('racecar')) 


// Count Frequency of Each Character
// Input: "banana"
// Output: { b:1, a:3, n:2 } ✨ Teaches hash maps / JS objects + iteration.



// function countFrequency(str) {
//     const charCount = {}
//     let i = 0
//     while (i < str.length) {
//         charCount[str[i]] = (charCount[str[i]] || 0) + 1
//         i++

//     }
//     return charCount
// }

// console.log(countFrequency('racecar')) 



//  Find the Most Frequent Character in a String
// Input: "success"
// Output: Most frequent: s (3 times) ✨ Builds on frequency map — find maximum occurrence.



// function frequentCharacter(str) {
//     const charCount = {}
//     let i = 0
//     let maxFrequency = 0
//     while (i < str.length) {
//         charCount[str[i]] = (charCount[str[i]] || 0) + 1
//         if (charCount[str[i]] > maxFrequency) maxFrequency = charCount[str[i]]
//         i++
//     }


//     return maxFrequency
// }

// console.log(frequentCharacter('aaabbbaaa')) 


//  Check if Two Strings Are Anagrams (Without Sorting)
// Input: "listen", "silent"
// Output: Anagram ✨ Use character frequency comparison — no .sort().


// function isAnagram(str1, str2) {

//     const str1Chars = {}
//     const str2Chars = {}
//     if (str1.length !== str2.length) return false
//     let i = 0
//     while (i < str1.length) {

//         str1Chars[str1[i]] = (str1Chars[str1[i]] || 0) + 1
//         str2Chars[str2[i]] = (str2Chars[str2[i]] || 0) + 1
//         i++

//     }

//     const result = Object.keys(str1Chars).every(key => str1Chars[key] === str2Chars[key])
//     return result
// }

// console.log(isAnagram('aaab', 'aaa'))


//  Find the First Non-Repeating Character
// Input: "aabbcddeff"
// Output: c ✨ Requires 2-pass algorithm: first count → then find first unique.


// function fristNonRepeatingChar(str) {
//     const length = str.length
//     let unique = {}

//     for (let i = 0; i < length; i++) {
//         unique[str[i]] = (unique[str[i]] || 0) + 1
//     }

//     for (const char of str) {
//         if (unique[char] === 1) return char
//     }

//     return null
// }


// console.log(fristNonRepeatingChar("aabbaacc"))



//  Remove All Duplicate Characters (Keep First Occurrence)
// Input: "programming"
// Output: "progamin" ✨ Use a visited set + build new string.



// function removeDuplicate(str) {
//     const visited = new Set()

//     for (const char of str) {
//         if (!visited.has(char)) {
//             visited.add(char)
//         }
//     }

//     return [...visited].join('')
// }
// console.log(removeDuplicate('programming'))



// 2️⃣ Check if a String Contains Only Alphabets (No Regex)
// Input: "HelloWorld123"
// Output: False ✨ Use ASCII ranges manually.

// function onlyAplhabet(str) {

//     for (const char of str) {
//         const code = char.charCodeAt()
//         const isUpperCase = code >= 65 && code <= 90
//         const isLowerCase = code >= 97 && code <= 122
//         if (!(isUpperCase || isLowerCase)) return false
//     }

//     return true
// }

// console.log(onlyAplhabet('abcdsdf'))


// function longestWord(str) {
//     str += ' '
//     const words = {}
//     let tempStr = ''
//     for (const char of str) {
//         if (char !== ' ') {
//             tempStr += char
//         }
//         if (char === ' ') {
//             words[tempStr.length] = tempStr
//             tempStr = ''
//         }
//     }

//     let max = 0
//     for (const key of Object.keys(words)) {
//         if (max < +key) max = key

//     }
//     return words[max]

// }


// console.log(longestWord('i love javascript'))



// function longestWord(str) {
//     str += ' '
//     let tempStr = ''
//     let longest = ''
//     for (const char of str) {
//         if (char !== ' ') {
//             tempStr += char
//         }
//         if (char === ' ') {
//             if (tempStr.length > longest.length) longest = tempStr
//             tempStr = ''
//         }
//     }


//     return longest

// }


// console.log(longestWord(' hello world'))


// Count the Number of Words (Manually Without split)
// Input: "  hi   there  world "
// Output: 3 words ✨ Detect transitions from space → non-space using logic.


// function countNumberOfwords(str) {
//     str += " "
//     let words = 0

//     for (const char of str) {
//         if (char === ' ') words++

//     }
//     return words
// }

// console.log(countNumberOfwords('where in the world'))


// // Input: "abc"
// // Output: a, ab, abc, b, bc, c ✨ Nested loops + substring construction.


// function substringConstruction(str) {

//     const subStr = []


//     for (let i = 0; i < str.length; i++) {
//         let temp = ''
//         for (let k = i; k < str.length; k++) {
//             temp += str[k]
//             subStr.push(temp)
//         }
//     }

//     return subStr

// }


// console.log(substringConstruction('abcd'))


//  Compress a String (Basic Run-Length Encoding)
// Input: "aaabbccccd"
// Output: "a3b2c4d1" ✨ Count consecutive characters and build encoded output.


// function encodedCharacter(str) {
//     let encodedString = ''
//     let count = 1
//     for (let i = 0; i < str.length; i++) {
//         if (str[i] === str[i + 1]) {
//             count++
//         } else {
//             encodedString += `${str[i]}${count}`
//             count = 1
//         }
//     }

//     return encodedString

// }

// console.log(encodedCharacter('aabbcaaff'))



// 3️⃣ Reverse Only the Words in a Sentence
// Input: "I love coding"
// Output: "coding love I" ✨ Split manually or build reverser yourself.


// function wordReverser(str) {
//     str = " " + str
//     let revWords = ''
//     let length = str.length
//     for (let i = length - 1; i >= 0; i--) {
//         if (str[i] === ' ') {
//             for (let k = i + 1; k < length; k++) {
//                 revWords += str[k]
//             }
//             length = i
//             if (i !== 0) revWords += ' '
//         }
//     }

//     return revWords
// }

// console.log((wordReverser("  hello world  ")))


// 1️⃣ Find if One String Is a Substring of Another (Manual Method)
// Input: Main string: "hellothere" Target string: "there"

// Output: true ✨ Manual parsing only; check character by character without using includes, or indexOf.


//My raw apporach
// function isSubstring(str, substr) {
//     for (let i = 0; i < str.length; i++) {
//         if (str[i] === substr[0]) {
//             let tempWord = ''
//             for (let k = i; k < i + substr.length; k++) {
//                 tempWord += str[k]
//             }
//             if (tempWord === substr) {
//                 return true

//             }
//         }

//     }
//     return false

// }

// console.log(isSubstring('hellomythereme', 'my'))




// function isSubstring(str, substr) {
//     for (let i = 0; i <= str.length - substr.length; i++) {
//         let isMatch = true
//         if (str[i] === substr[0]) {
//             for (let k = 0; k < substr.length; k++) {
//                 if (str[i + k] !== substr[k]) {
//                     isMatch = false
//                     break
//                 }
//             }
//             if (isMatch) return true

//         }

//     }
//     return isMatch

// }

// console.log(isSubstring('hlong', 'long'))



// Manual Substring Search (Without Using indexOf)
// Input: text = "hello world", pattern = "wor"
// Output: Found at index 6 ✨ Classic naive pattern matching algorithm (two nested loops).

// function searchSubstring(str, substr) {
//     for (let i = 0; i <= str.length - substr.length; i++) {
//         let isMatch = true
//         if (str[i] === substr[0]) {
//             for (let k = 0; k < substr.length; k++) {
//                 if (str[i + k] !== substr[k]) {
//                     isMatch = false
//                     break
//                 }
//             }
//             if (isMatch) return i

//         }

//     }
//     return 0

// }

// console.log(searchSubstring('hello world', 'wor'))


// function isRotation(str, substr) {
//     str = str + str
//     for (let i = 0; i <= str.length - substr.length; i++) {
//         let isMatch = true
//         if (str[i] === substr[0]) {
//             for (let k = 0; k < substr.length; k++) {
//                 if (str[i + k] !== substr[k]) {
//                     isMatch = false
//                     break
//                 }
//             }
//             if (isMatch) return 'rotation'

//         }

//     }
//     return `not rotation`

// }

// console.log(isRotation('abcdea', 'cdeaba'))



//  Count Frequency of Each Word in a Sentence
// Input: "i love coding and i love javascript"
// Output: { i:2, love:2, coding:1, and:1, javascript:1 } ✨ Word parsing + map building.


// function wordCount(str) {
//     str += ' '
//     const wordsfreq = {}

//     let tempword = ''

//     for (let i = 0; i < str.length; i++) {
//         if (str[i] !== ' ') {
//             tempword += str[i]
//         } else if (tempword.length > 0) {
//             wordsfreq[tempword] = (wordsfreq[tempword] || 0) + 1
//             tempword = ''
//         }


//     }

//     return wordsfreq
// }

// console.log(wordCount('i love  coding i love coding and'))



// Check If a String Is a Pangram
// Input: "The quick brown fox jumps over the lazy dog"
// Output: Pangram ✨ Check if all 26 letters exist.

// function isPanagram(str) {
//     str = str.toLowerCase()
//     const visited = new Set()
//     for (const char of str) {
//         const code = char.charCodeAt()
//         const isLowerCase = code >= 97 && code <= 122
//         if (isLowerCase) visited.add(char)
//         if (visited.size === 26) return true
//     }
//     return false
// }


// console.log(isPanagram('The quick brown fox jumps over the lazy dog'))



//  Remove All Duplicate Words From a Sentence
// Input: "this is is a test test string"
// Output: "this is a test string" ✨ Track seen words, build cleaned sentence.

// function removeDuplicate(str) {
//     str += ' '
//     let tempword = ''
//     const visited = new Set()

//     for (let i = 0; i < str.length; i++) {
//         if (str[i] !== ' ') {
//             tempword += str[i]
//         } else if (tempword.length > 0) {
//             if (!visited.has(tempword)) {
//                 visited.add(tempword)
//             }
//             tempword = ''
//         }
//     }


//     return [...visited].join(' ')

// }

// console.log(removeDuplicate("this is is a test test string"))



// Find the Longest Palindromic Substring (Brute Force Allowed)
// Input: "babad"
// Output: "bab" or "aba" ✨ Check all substrings; teaches brute-force reasoning.


// function longestPalindrome(str) {
//     let subStr = ''
//     for (let i = 0; i < str.length; i++) {
//         let temp = ''
//         for (let j = i; j < str.length; j++) {
//             temp += str[j]
//             const result = isPalindrome(temp)
//             if (result) {
//                 if (subStr.length < temp.length) subStr = temp
//             }


//         }
//     }

//     return subStr
// }

// console.log(longestPalindrome('madan'))


// function isPalindrome(str) {
//     for (let i = 0; i < str.length / 2; i++) {
//         if (str[i] !== str[str.length - i - 1]) return false

//     }
//     return true
// }   



// Find All Anagram Pairs in an Array of Strings
// Input: ["cat", "tac", "act", "dog"]
// Output: ["cat","tac","act"]


// function anagramPair(str1, str2) {

//     if (str1.length !== str2.length) return false

//     const frequency = new Array(26).fill(0);

//     for (let i = 0; i < str1.length; i++) {

//         frequency[str1.charCodeAt(i) - 97]++
//         frequency[str2.charCodeAt(i) - 97]--

//     }

//     for (const count of frequency) {
//         if (count !== 0) return false
//     }

//     return true
// }



// function checkAllAnagram(arr) {

//     const visited = new Set()
//     const allAnagram = []

//     for (let i = 0; i < arr.length; i++) {
//         for (let j = i + 1; j < arr.length; j++) {
//             if (anagramPair(arr[i], arr[j])) {
//                 visited.add(i)
//                 visited.add(j)
//             }
//         }
//     }

//     for (let i = 0; i < arr.length; i++) {
//         if (visited.has(i)) {
//             allAnagram.push(arr[i])
//         }
//     }

//     return allAnagram

// }


// console.log('res', checkAllAnagram(["cat", "dog", "tac", "bat", "god", "act",]))


// Find the Longest Substring Without Repeating Characters (Sliding Window)
// Input: "abcabcbb"
// Output: "abc" ✨ Introduction to sliding windows, hash maps, and window shrinking logic.



//brute force

// function longestSubstring(str) {
//     let longestStr = ''
//     for (let i = 0; i < str.length; i++) {
//         let tempStr = ''
//         const seen = new Set();
//         for (let j = i; j < str.length; j++) {
//             if (seen.has(str[j])) break
//             tempStr += str[j]
//             seen.add(str[j])
//             if (tempStr.length > longestStr.length) longestStr = tempStr
//         }
//     }

//     return longestStr
// }


// console.log(longestSubstring('pwwkew'))




//sliding window


function longestSubstring(str) {   // a b c a b c b b 

    const seen = new Set()
    let left = 0  //  
    let longestStr = ''
    for (let right = 0; right < str.length; right++) {   // 0 

        while (seen.has(str[right])) {   // 
            seen.delete(str[left])
            left++
        }

        seen.add(str[right])
        if (str.slice(left, right + 1).length > longestStr.length) longestStr = str.slice(left, right + 1)

    }


    return longestStr

}
console.log(longestSubstring('abcabcbb'))
