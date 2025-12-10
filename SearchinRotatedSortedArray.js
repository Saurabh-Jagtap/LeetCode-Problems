
// Problem Statement

// You are given an array nums that was originally sorted in increasing order
// but was rotated at some pivot unknown to you.

// You are also given a target value.

// Return the index of the target, or -1 if it is not present.

var search = function (nums, target) {
    let left = 0;
    let right = nums.length - 1;

    while (left <= right) {
        mid = left + Math.floor((right - left) / 2);
        if(nums[mid] === target){
            return mid;
        }
        if (nums[left] <= nums[mid]){
            // Left side is sorted
            if(target < nums[mid] && nums[left] <= target){
                right = mid - 1;
            }else{
                left = mid + 1;
            }
        }else{
            // Right side is sorted
            if(target > nums[mid] && target <= nums[right]){
                left = mid + 1;
            }else{
                right = mid - 1;
            }
        }
    }
    return -1;
};
const nums = [4, 5, 6, 7, 0, 1, 2];
const target = 0
console.log(search(nums, target))

// Incorrect code - My First Approach
// var search = function (nums, target) {
//     let left = 0;
//     let right = nums.length - 1;

//     while (left < right) {
//         mid = left + Math.floor((right - left) / 2)
//         if (nums[mid] === target) {
//             return mid;
//         }

//         if(nums[mid] > nums[left]){
//             left = mid;
//         }else{
//             right = mid;
//         }
//     }
//     return -1;
// };
// const nums = [4, 5, 6, 7, 0, 1, 2];
// const target = 0
// console.log(search(nums, target))