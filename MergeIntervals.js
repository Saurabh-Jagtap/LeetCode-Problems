// Given an array of intervals where intervals[i] = [starti, endi], 
// merge all overlapping intervals, and return an array of the non-overlapping intervals 
// that cover all the intervals in the input.

var merge = function (intervals) {
    intervals.sort((a,b) => a[0] - b[0]); //very important to sort the array first
    let result = []
    result.push(intervals[0])
    for (i = 1; i < intervals.length; i++) {
        let curr = intervals[i]
        let last = result[result.length - 1]

        if(curr[0] <= last[1]){
            last[1] = Math.max(last[1], curr[1])
        }else{
            result.push(curr)
        }
    }
    return result;
};
const intervals = [[1, 3], [2, 6], [8, 10], [15, 18]]
console.log(merge(intervals))