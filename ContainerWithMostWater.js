
// Core Concept - Two Pointers (But at opposite ends)
// Container with most water

// Two Pointer Approach
var maxArea = function(height){
    let left = 0;
    let right = height.length - 1;
    let area = 0;
    
    while(left<right){
        // Compute Area
        wt = right - left;
        ht = Math.min(height[left], height[right]); 
        area = Math.max(area, ht * wt);

        // Here, we are moving only one pointer with a condition.
        if(height[left]<height[right]){
            left++
        }else{
            right--
        }
    }
    return area;
}

const height = [1,8,6,2,5,4,8,3,7];
console.log(maxArea(height));


// **************************************************************
// Testing Math functions (Can ignore this part)
// let a=1
// let b=2
// let d=3
// let e=4

// let c = Math.max(b, d * e)
// console.log(c);
// **************************************************************



// Brute Force
// var maxArea = function(height){
//     let wt = 0;
//     let area = 0;
//     let ht = 0
    
//     for(left=0; left<height.length; left++){
//         for(right=1; right<height.length; right++){
//             wt = right - left;
//             ht = Math.min(height[left], height[right]); 
//             area = Math.max(area, ht * wt);
//         }
//     }
//     return area;
// }

// const height = [1,8,6,2,5,4,8,3,7];
// console.log(maxArea(height));
