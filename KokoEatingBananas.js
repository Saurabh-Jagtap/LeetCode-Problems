// Koko loves to eat bananas. 
// There are n piles of bananas, the ith pile has piles[i] bananas. 
// The guards have gone and will come back in h hours.

// Koko can decide her bananas-per-hour eating speed of k. 
// Each hour, she chooses some pile of bananas and eats k bananas from that pile. 
// If the pile has less than k bananas, she eats all of them instead and will not eat any more bananas during this hour.

// Koko likes to eat slowly but still wants to finish eating all the bananas before the guards return.

// Return the minimum integer k such that she can eat all the bananas within h hours.

var minEatingSpeed = function (piles, h) {
    let left = 1;
    let right = Math.max(...piles)
    let ans = 0;

    function totalHours(k) {
        let totalHour = 0;
        for (let pile = 0; pile < piles.length; pile++) {
            let hourPerPile = Math.ceil(piles[pile] / k);
            totalHour += hourPerPile;
        }
        return totalHour;
    }

    while(left <= right){
        let mid = left + Math.floor((right - left) / 2);

        let totalHour = totalHours(mid);
        if(totalHour <= h){
            ans = mid;
            right = mid - 1;
        }else{
            left = mid + 1;
        }
    }

    return ans;
};
const piles = [3, 6, 7, 11]
const h = 8
console.log(minEatingSpeed(piles, h))

