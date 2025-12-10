// Given an integer array nums, 
// return all the triplets [nums[i], nums[j], nums[k]] such that i != j, i != k, and j != k, 
// and nums[i] + nums[j] + nums[k] == 0.

// Notice that the solution set must not contain duplicate triplets.
var threeSum = function (nums) {
    nums.sort((a, b) => a - b);
    let arr = []
    for (first = 0; first < nums.length; first++) {
        let right = nums.length - 1;
        let left = first + 1;

        if(first > 0 && nums[first] === nums[first - 1]) continue

        while (left < right) {
            let sum = nums[first] + nums[left] + nums[right];
            if (sum == 0) {
                arr.push([nums[first], nums[left], nums[right]])
                left++;
                right--;

                while(left < right && nums[left] === nums[left - 1]){
                    left++
                }

                while(left < right && nums[right] === nums[right + 1]){
                    right--
                }
            } else if (sum < 0) {
                left++
            } else {
                right--
            }
        }
    }
    return arr;
}
const nums = [-1, 0, 1, 2, -1, -4]
console.log(threeSum(nums))

// let arr = []
// let left = 1
// let right = 2
// const nums = [-1, 0, 1, 2, -1, -4]
// for (i = 0; i < nums.length; i++) {
//         arr.push([nums[i], nums[left], nums[right]])
//     }
//     console.log(arr)