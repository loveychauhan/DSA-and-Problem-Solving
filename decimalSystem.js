// const digit = [2, 4, 6, 5] 
const digit = [7, 6, 2]

function digitToNum(digit) {
    const len = digit.length
    sum = 0
    for (let i = 1; i <= len; i++) {
        sum += digit[len - i] * (10 ** (len - i))
    }
    console.log(sum)
}




