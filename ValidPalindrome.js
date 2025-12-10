// A phrase is a palindrome if, 
// after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, 
// it reads the same forward and backward. Alphanumeric characters include letters and numbers.

// Given a string s, return true if it is a palindrome, or false otherwise.

var isPalindrome = function (s) {
    function isAlnum(ch) {
        return /^[a-zA-Z0-9]$/.test(ch);
    }

    let left = 0;
    let right = s.length - 1;

    while(left < right){
        if(!isAlnum(s[left])){
            left++
            continue;
        }

        if(!isAlnum(s[right])){
            right--
            continue;
        }

        if(s[left].toLowerCase() !== s[right].toLowerCase()){
            return false
        }else{
            left++;
            right--
        }
    }
    return true;
};
const s = "A man, a plan, a canal: Panama"
console.log(isPalindrome(s))
