// Given a string s, find the first non-repeating character in it and return its index. If it does not exist, return -1.

var firstUniqChar = function (s) {
    let map = new Map()
    for (i = 0; i < s.length; i++) {
        if (map.has(s[i])) {
            map.set(s[i], map.get(s[i]) + 1)
        } else {
            map.set(s[i], 1)
        }
    }
    for (j = 0; j < s.length; j++) {
        if(map.get(s[j]) == 1){
            return j;
        }
    }
    return -1
};
const s = "aabb"
console.log(firstUniqChar(s));
