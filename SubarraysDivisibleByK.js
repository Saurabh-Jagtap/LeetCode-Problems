// Given an integer array nums and an integer k, 
// return the number of non-empty subarrays that have a sum divisible by k.

// A subarray is a contiguous part of an array.

var subarraysDivByK = function (nums, k) {
    let map = new Map()
    map.set(0, 1)
    let prefixSum = 0
    let count = 0
    for (i = 0; i < nums.length; i++) {
        let remainder = 0;
        prefixSum += nums[i]
        remainder = ((prefixSum % k) + k) % k
        if(map.has(remainder)){
            count += map.get(remainder)
            map.set(remainder, map.get(remainder) + 1)
        }else{
            map.set(remainder, 1)
        }
    }
    return count;
};

const nums = [4, 5, 0, -2, -3, 1]
const k = 5   
console.log(subarraysDivByK(nums, k));
