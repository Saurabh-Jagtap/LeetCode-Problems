// Given two strings ransomNote and magazine, 
// return true if ransomNote can be constructed by using the letters from magazine and false otherwise.

// Each letter in magazine can only be used once in ransomNote.

var canConstruct = function (ransomNote, magazine) {
    let map = new Map()
    for (i = 0; i < magazine.length; i++) {
        if (map.has(magazine[i])) {
            map.set(magazine[i], map.get(magazine[i]) + 1)
        } else {
            map.set(magazine[i], 1)
        }
    }

    for (j = 0; j < ransomNote.length; j++) {
        if (!map.has(ransomNote[j])) {
            return false
        }

        map.set(ransomNote[j], map.get(ransomNote[j]) - 1)

        if (map.get(ransomNote[j]) < 0) {
            return false
        }
    }
    return true
};
const ransomNote = "aa"
const magazine = "baa"
console.log(canConstruct(ransomNote, magazine))