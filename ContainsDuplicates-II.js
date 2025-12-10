// Given an integer array nums and an integer k, 
// return true if there are two distinct indices i and j in the array such that nums[i] == nums[j] and abs(i - j) <= k.

var containsNearbyDuplicate = function (nums, k) {
    let set = new Set();
    let left = 0;

    for (right = 0; right < nums.length; right++) {
        if(set.has(nums[right])){
            return true;
        }

        set.add(nums[right]);

        // Window size
        if(Math.abs(right - left) >= k){
            set.delete(nums[left])
            left++
        }
    }
    return false;
};
const nums = [1,2,3,1]
const k = 3
console.log(containsNearbyDuplicate(nums, k))