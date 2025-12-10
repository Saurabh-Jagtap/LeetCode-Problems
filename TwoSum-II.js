// Given a 1-indexed array of integers numbers that is already sorted in non-decreasing order, 
// find two numbers such that they add up to a specific target number. 
// Let these two numbers be numbers[index1] and numbers[index2]

// Return the indices of the two numbers, index1 and index2, added by one as an integer array [index1, index2] of length 2.

// The tests are generated such that there is exactly one solution. You may not use the same element twice.

// Your solution must use only constant extra space.

// var twoSum = function (numbers, target) {
//     let left = 0
//     let right = numbers.length - 1

//     while (left < right) {
//         let sum = numbers[left] + numbers[right]
//         if (sum === target) {
//             return [left + 1, right + 1]
//         } else if (sum < target) {
//             left++
//         } else {
//             right--
//         }
//     }
//     return -1
// };
// const numbers = [2, 7, 11, 15]
// const target = 9
// console.log(twoSum(numbers, target));

var getConcatenation = function(nums) {
    let right = nums.length;
    let temp = nums.length;
    for(left = 0; left < temp; left++){
        nums[right] = nums[left];
        right++
    }
    return nums;
};
const nums = [1,2,1]
console.log(getConcatenation(nums))
