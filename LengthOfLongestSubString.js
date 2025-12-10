
var lengthOfLongestSubstring = function(s){
    const mySet = new Set();
    let left = 0;
    let maxlen = 0;
    for(let right = 0; right < s.length; right++){
        let currentchar = s[right];
        while(mySet.has(currentchar)){
            mySet.delete(s[left]);
            left++;
        }
        mySet.add(currentchar);
        maxlen = Math.max(maxlen, right - left + 1)
    }
    return maxlen;
}

const s = "pwwkew"
console.log(lengthOfLongestSubstring(s))
