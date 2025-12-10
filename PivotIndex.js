
// Imagine the array as a seesaw ⚖️
// *** Pivot index is the point where the seesaw balances ***

// Solving it using prefix sum
var pivotIndex = function(nums){
    let leftSum = 0;
    let totalSum = nums.reduce((a,b) => a + b, 0);
    let rightSum = 0;

    for(let i=0; i<nums.length; i++){
        rightSum = totalSum - nums[i] - leftSum;
        if(leftSum === rightSum){
            return i; //pivot found
        }
        leftSum += nums[i]
    }
    return -1;  //pivot not found
}
const nums = [1,7,3,6,5,6];
console.log(pivotIndex(nums));


// INCORRECT CODE - FIRST ATTEMPT
// var pivotIndex = function(nums){
//     let prefixSum = [];
//     let sum = 0;
//     let leftSum = 0;
//     let rightSum = 0;
//     for(i = 0; i < nums.length; i++){
//         sum += nums[i];
//         prefixSum[i] = sum;
//         leftSum = prefixSum[i-1];
//         rightSum = prefixSum[prefixSum.length - 1] - prefixSum[i];
//         if(leftSum === rightSum){
//             return i;
//         }
//     }
//     // return prefixSum;
// }

// const nums = [1,7,3,6,5,6]
// console.log(pivotIndex(nums))