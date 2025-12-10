// Given an array of positive integers nums and a positive integer target, 
// return the minimal length of a subarray whose sum is greater than or equal to target. 
// If there is no such subarray, return 0 instead.

// var minSubArrayLen = function (target, nums) {
//     let left = 0;
//     let currentSum = 0;
//     let minLen = Infinity;
//     for (right = 0; right < nums.length; right++) {
//         currentSum += nums[right]
//         while (currentSum >= target) {
//             minLen = Math.min((right - left + 1), minLen);
//             currentSum -= nums[left]
//             left++
//         }
//     }
//     return minLen === Infinity ? 0 : minLen
// };
// const nums = [1, 4, 4]
// const target = 4
// console.log(minSubArrayLen(target, nums));


var isPalindrome = function(x) {
    let reversed = String(x).split('').reverse().join('')
    let reversedNum = Number(reversed)
    return reversedNum === x?true:false
};
const x = 121
console.log(isPalindrome(x))