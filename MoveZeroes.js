
// Concept - Two Pointers

var moveZeroes = function (nums){
    let j = 0;
    for(i = 0; i<nums.length; i++){
        if(nums[j] === 0 && nums[i] !== 0 ){
            let temp = 0;
            temp = nums[j];
            nums[j] = nums[i];
            nums[i] = temp;
            j++
        }
        if(nums[j] !== 0){
            j++;
        }
    }
    return nums;
}

const nums = [0,1,0,3,12]
console.log(moveZeroes(nums))