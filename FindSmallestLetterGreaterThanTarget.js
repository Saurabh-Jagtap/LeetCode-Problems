// You are given:
// a sorted array of characters
// a target character

// Your task:
// Return the smallest character in the array that is strictly greater than the target.
// If no such character exists, return the first character of the array

var findSmallestLetter = function (str, target) {
    let left = 0;
    let right = str.length - 1;
    let ans = -1;

    while (left <= right) {
        let mid = left + Math.floor((right - left) / 2)
        if (str[mid] > target) {
            ans = mid;
            right = mid - 1;
        } else {
            left = mid + 1;
        }
    }
    if(ans === -1){
        return str[0];
    }
    return str[ans];
}
const str = ['a', 'c', 'f', 'h']
const target = 'f'
console.log(findSmallestLetter(str, target))