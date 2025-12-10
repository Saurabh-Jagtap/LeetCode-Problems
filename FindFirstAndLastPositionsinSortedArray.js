// Given an array of integers nums sorted in non-decreasing order, find the starting and ending position of a given target value.
// If target is not found in the array, return [-1, -1].

var searchRange = function (nums, target) {
    var firstIndex = function (nums, target) {
        let left = 0;
        let right = nums.length - 1;
        let index = -1;
        while (left <= right) {
            mid = left + Math.floor((right - left) / 2)
            // First Occurence
            if (nums[mid] === target) {
                index = mid;
                right = mid - 1;
            } else if (target < nums[mid]) {
                right = mid - 1;
            } else {
                left = mid + 1;
            }
        }
        return index;
    }

    var lastIndex = function (nums, target) {
        let left = 0;
        let right = nums.length - 1;
        let index = -1;
        while (left <= right) {
            mid = left + Math.floor((right - left) / 2)
            // Last Occurence
            if (nums[mid] === target) {
                index = mid;
                left = mid + 1;
            } else if (target > nums[mid]) {
                left = mid + 1
            } else {
                right = mid - 1
            }
        }
        return index;
    }
    return [firstIndex(nums, target), lastIndex(nums, target)]
};
const nums = [5, 7, 7, 8, 8, 10];
const target = 8;
console.log(searchRange(nums, target))
