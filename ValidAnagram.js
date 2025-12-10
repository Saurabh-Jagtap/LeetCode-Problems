
// *** Using for of loop ***

// function isAnagram(s,t){
//     if(s.length != t.length){
//         return false;
//     }
//     let map = new Map();

//     for(i of s){
//        if(map.has(i)){
//         map.set(i, map.get(i) + 1);
//        }else{
//         map.set(i, 1);
//        }
//     }

//     for(j of t){
//         if(!map.has(j)){
//             return false;
//         }
//         map.set(j, map.get(j) - 1)

//         if(map.get(j) < 0){
//             return false;
//         }
//     }

//     return true
// }

// let s = "anagsam";
// let t = "nagaram";
// let result = isAnagram(s,t);
// console.log(result);





// *** Using Normal for loop ***

const isAnagram = function (s,t){
	let map = new Map();

	if(s.length !== t.length){
		return false;
	}

	for(i=0; i<s.length; i++){
		if(map.has(s[i])){
			map.set(s[i], map.get(s[i]) + 1);
		}else{
			map.set(s[i], 1);
		}
	}

	for(j=0; j<t.length; j++){
		if(!map.has(t[j])){
			return false;
		}
		
		map.set(t[j], map.get(t[j]) - 1)

		if(map.get(t[j]) < 0){
			return false;
		}
	}
    return true;
}

const s = "cat"
const t = "tac"
console.log(isAnagram(s,t));
