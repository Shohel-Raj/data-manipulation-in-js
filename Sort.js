const number = [100, 1, 25, 10, 15];
const sortedNumber = number.sort((a, b) => a - b);

const fruts = ["Apple", "banana", "Dante", "candy"];

const sortedFruts = fruts.sort((a, b) => a.localeCompare(b));

const arr = [1, 2, [3, 4, [5, 6]]];

const flatarr = arr.flat(Infinity);

const tagsFormPost = [
  ["javascript", "react", "css"],
  ["node", "express", "css"],
  ["node", "express", "css"],
  ["tailwind", "javascript", "html"],
];

const sortedTags = [...new Set(tagsFormPost.flat(Infinity))];

const curentUserRole = ["user", "editor"];
const featuresAccessRole = ["admin", "manager"];

const isAccessable = curentUserRole.some((role) =>
  featuresAccessRole.includes(role)
);

const arrr = Array.from({ length: 5 }, (_, i) => i);

const range = (start, stop, step) =>
  Array.from({ length: Math.ceil((stop - start) / step) }, (_,i)=>i);

console.log(range(1,11,1))