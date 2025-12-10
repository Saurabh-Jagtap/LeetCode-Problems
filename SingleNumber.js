// *** By sorting method ***
// const nums = [2,3,4,4,5,2]
// nums.sort((a,b)=>a-b);
// for(let i=0; i<nums.length; i++){
//   if(nums[i] !== nums[i-1] && nums[i] !== nums[i+1]){
//     console.log(nums[i]); // 3
//   }
// }

// *** By XOR method ***
const nums = [2,2,3]
let result = 0
for(let n of nums){
  result = result ^ n
}
console.log(result)

