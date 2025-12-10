
// Subarray Sum equals k [Concept - Prefix Sum + Hash Maps]

var subarraySum = function(nums, k){
    let currentSum = 0;
    let count = 0;
    const map = new Map();
    map.set(0,1);

    for (const i of nums) {
        currentSum += i;

        if(map.has(currentSum - k)){
            count += map.get(currentSum - k);
        }

        map.set(currentSum, (map.get(currentSum) || 0) + 1)
        console.log(map)
    }
    return count;
}

const nums = [1,2,3]
const k = 3
console.log(subarraySum(nums, k));
