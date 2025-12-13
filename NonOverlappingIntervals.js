// Given an array of intervals intervals where intervals[i] = [starti, endi], 
// return the minimum number of intervals you need to remove to make the rest of the intervals non-overlapping.

// Note that intervals which only touch at a point are non-overlapping. 
// For example, [1, 2] and [2, 3] are non-overlapping.

// This is the code chatgpt provided
var eraseOverlapIntervals = function (intervals) {
    intervals.sort((a, b) => a[1] - b[1])
    let lastEnd = intervals[0][1];
    let removed = 0

    for (i = 1; i < intervals.length; i++) {
        let curr = intervals[i]

        if (curr[0] < lastEnd) {
            removed++
        } else {
            lastEnd = curr[1]
        }
    }
    return removed;
};
const intervals = [[1,5],[2,3],[4,6],[7,8]]
console.log(eraseOverlapIntervals(intervals));



// This is the code which I wrote and works fine but internal working wrong (Accepted by leetcode)
// var eraseOverlapIntervals = function(intervals) {
//     intervals.sort((a, b) => a[1] - b[1])
//     let result = [];
//     result.push(intervals[0])
//     let removed = 0

//     for(i=1; i<intervals.length; i++){
//         let curr = intervals[i]
//         let last = result[result.length - 1]

//         if(curr[0] < last[1]){
//             removed++
//         }else{
//             last[1] = curr[1]
//         }
//     }
//     return removed;
// };
// const intervals = [[1,4], [2,3], [3,4], [4,5]]
// console.log(eraseOverlapIntervals(intervals));
