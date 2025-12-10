
// *** Sets Implementation ***
const containsDuplicate = function(nums){
    const mySet = new Set();
    for (const num of nums) {
        if(mySet.has(num)){
            return true;
        }
        mySet.add(num)
    }
    return false;
}

const nums = [1,2,3,1]
console.log(containsDuplicate(nums))