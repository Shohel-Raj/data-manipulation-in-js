const postsArray = [
  { id: 1, title: "Mastering JavaScript Fundamentals", author: "Arif Hossain" },
  { id: 2, title: "A Beginner’s Guide to React", author: "Nusrat Jahan" },
  { id: 3, title: "Understanding Node.js and Express", author: "Rahim Uddin" },
  { id: 4, title: "Design Thinking in UI/UX", author: "Tania Akter" },
  {
    id: 5,
    title: "Building RESTful APIs with MongoDB",
    author: "Hasan Mahmud",
  },
];

const lookUpTable = postsArray.reduce((table, post) => {
  table[post.id] = post;

  return table;
});

const post = lookUpTable[id]; // O(1)
const postwitouthLookupTable = postsArray.find((post) => post.id == id); // O(n)
