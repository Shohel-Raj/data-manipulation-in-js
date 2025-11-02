const course1 = {name: "JavaScript Basics", duration: 30, level: "Beginner"};
const course2 = {name: "Advanced JavaScript", duration: 45, level: "Advanced"};
const course3 = {name: "JavaScript Frameworks", duration: 40, level: "Intermediate"};

const map = new Map();
map.set(course1, {courseId: "level1"});
map.set(course2, {courseId: "level2"});
map.set(course3, {courseId: "level3"});



const courses =[["course 1","level1"],["course 2", "level2"]]

const map2 =new Map(courses)



// map.delete(course2);
// map.has(course2);

// for ( let value of map.values()){
//     value.courseId = "modified"+value.courseId;
//     console.log(value)
// }

// map.clear()

console.log(map2);
