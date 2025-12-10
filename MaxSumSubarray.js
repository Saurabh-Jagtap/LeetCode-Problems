const maxSumSubarray = function (nums,k){
    // If k is greater than array length, not possible
    if(k > nums.length){
        return null;
    }
    // Step 1 - Find the sum of first window
    let windowSum = 0;
    for(let num = 0; num < k; num++){
        windowSum += nums[num];
    }

    // Step 2 - Set maxsum to first window's sum
    let maxsum = windowSum;

    // Step 3 - Slide the window through the array
    for(let right = k; right<nums.length; right++){
        // Subtract element that's leaving the window
        windowSum -= nums[right - k];
        // Add the new element and enters the window
        windowSum += nums[right]

        if(windowSum > maxsum){
            maxsum = windowSum;
        }
    }
    return maxsum;
}

const nums = [1,2,3,4,5];
const k = 3;
console.log(maxSumSubarray(nums, k))