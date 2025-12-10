// function TwoSum(nums,target){
//     let map = new Map();
//     for(i=0; i<nums.length; i++){
//         compliment = target - nums[i];
//         if(map.has(compliment)){
//             return [map.get(compliment),i]
//         }
//         map.set(nums[i], i);
//     }
// }

// nums = [2,7,11,15]
// target = 9
// let result = TwoSum(nums,target)
// console.log(result)


// Leetcode Quest Problem
var findMaxConsecutiveOnes = function (nums) {
    let currentCount = 0;
    let maxCount = 0;
    for (i = 0; i < nums.length; i++) {
        if(nums[i] === 1){
            currentCount += 1;
        }else{
            maxCount = Math.max(maxCount, currentCount)
            currentCount = 0
        }
    }
    maxCount = Math.max(maxCount, currentCount)
    return maxCount;
};

const nums = [1,1,0,1,1,1]
console.log(findMaxConsecutiveOnes(nums))
