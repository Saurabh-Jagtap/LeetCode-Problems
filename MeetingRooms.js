// Given an array of meeting time intervals intervals, where
// each interval is [start, end],
// return true if a person can attend all meetings,
// or false if any two meetings overlap.

// Input: intervals = [[0,30],[5,10],[15,20]]
// Output: false   // because 5–10 overlaps with 0–30

// Input: intervals = [[7,10],[2,4]]
// Output: true    // no overlap

function canAttendMeetings(intervals) {
    intervals.sort((a, b) => a[0] - b[0])
    let result = []
    result.push(intervals[0])
    let i = 1;
    while (i < intervals.length) {
        let curr = intervals[i]
        let last = result[result.length - 1]

        if (curr[0] < last[1]) {
            return false;
        }else{
            result.push(curr)
        }
        i++
    }
    return true;
}
const intervals = [[7, 10], [2, 4]]
console.log(canAttendMeetings(intervals))
