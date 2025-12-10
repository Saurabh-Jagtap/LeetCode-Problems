// Given a non-negative integer x, return the square root of x rounded down to the nearest integer. 
// The returned integer should be non-negative as well.

var mySqrt = function (x) {
    let left = 0;
    let right = x;
    let ans = 0;

    while (left <= right) {
        let mid = left + Math.floor((right - left) / 2);

        if (mid * mid == x) {
            return mid;
        } else if (mid * mid < x) {
            ans = mid;
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    return ans;
};
const x = 16;
console.log(mySqrt(x))