
// Correct Approach - Prefix Sum
function doesSubarrayExist(nums, target) {
    let map = new Map();
    let prefixSum = 0;
    for (i = 0; i < nums.length; i++) {
        prefixSum += nums[i];
        if(prefixSum === target){
            return true;
        }
        if (map.has(prefixSum - target)) {
            return true
        }
        map.set(prefixSum, 1);
    }
    return false
}
const nums = [2, -2, 5]  //false
const target = 5
console.log(doesSubarrayExist(nums, target))



// I applied Two sum logic it works but can't handle edge cases
// function doesSubarrayExist(nums, target) {
//     let map = new Map();
//     let prefixSum = 0;
//     for (i = 0; i < nums.length; i++) {
//         prefixSum += nums[i];
//         if (map.has(target - nums[i])) {
//             return true
//         }
//         map.set(prefixSum, 1);
//     }
//     return false
// }

// const nums = [5, 6, -1, 10]  //false
// const target = 10
// console.log(doesSubarrayExist(nums, target))
// [1,4,20,3,10,5] target - 33 //true
// [-10, 0, 10, 20, -20] target - 0 //true