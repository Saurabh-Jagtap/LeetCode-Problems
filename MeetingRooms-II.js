// Given an array of meeting time intervals:
// intervals = [[start1, end1], [start2, end2], ...]

// Return the minimum number of conference rooms required.

// Input: [[0, 30], [5, 10], [15, 20]]
// Output: 2

// Why?
// Meeting 1: 0–30
// Meeting 2: 5–10 (overlaps with meeting 1 → needs another room)
// Meeting 3: 15–20 (overlaps with meeting 1 → still needs 2 rooms)
// Total rooms needed = 2

// Example-2
// Input: [[7,10],[2,4]]
// Output: 1


var totalMeetingRooms = function (intervals) {
    let start = []
    let end = []
    
    for (i = 0; i < intervals.length; i++) {
        start.push(intervals[i][0])
        end.push(intervals[i][1])
    }
    start.sort((a,b) => a - b)
    end.sort((a,b) => a - b)

    let a = 0;
    let b = 0;
    let meetingRoom = 0
    let current = 0
    while (a < intervals.length) {
        if (start[a] < end[b]) {
            current++
            meetingRoom = Math.max(meetingRoom, current)
            a++
        }else{
            current--
            b++
        }
    }
    return meetingRoom 
}
const intervals = [[7,10],[2,4]]
console.log(totalMeetingRooms(intervals));

