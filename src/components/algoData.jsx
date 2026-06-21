const algorithmsData = [
  {
    id: 1,
    title: "Bubble Sort",
    desc: "Repeatedly swaps adjacent elements that are in the wrong order. Simple but slow for large datasets.",
    best: "O(n)",
    average: "O(n²)",
    worst: "O(n²)",
    space: "O(1)",
  
  },
  {
    id: 2,
    title: "Selection Sort",
    desc: "Finds the smallest element and places it at the beginning. Easy to understand but not efficient.",
    best: "O(n²)",
    average: "O(n²)",
    worst: "O(n²)",
    space: "O(1)"
  },
  {
    id: 3,
    title: "Insertion Sort",
    desc: "Inserts each element into its correct position. Great for small or nearly sorted data.",
    best: "O(n)",
    average: "O(n²)",
    worst: "O(n²)",
    space: "O(1)"
  },
  {
    id: 4,
    title: "Merge Sort",
    desc: "Uses divide and conquer to split and merge arrays. Very fast and stable.",
    best: "O(n log n)",
    average: "O(n log n)",
    worst: "O(n log n)",
    space: "O(n)"
  },
  {
    id: 5,
    title: "Quick Sort",
    desc: "Chooses a pivot and partitions the array. Extremely efficient in most cases.",
    best: "O(n log n)",
    average: "O(n log n)",
    worst: "O(n²)",
    space: "O(log n)"
  },
  {
    id: 6,
    title: "Binary Search",
    desc: "Efficient searching using divide and conquer. Works only on sorted arrays.",
    best: "O(log n)",
    average: "O(log n)",
    worst: "O(log n)",
    space: "O(1)"
  },
  {
    id: 7,
    title: "Linear Search",
    desc: "Sequential search checking each element until match found.",
    best: "O(1)",
    average: "O(n)",
    worst: "O(n)",
    space: "O(1)"
  },
  {
    id: 8,
    title: "BFS (Breadth First Search)",
    desc: "Explores nodes level-by-level using a queue. Used for shortest path in unweighted graphs.",
    best: "O(V + E)",
    average: "O(V + E)",
    worst: "O(V + E)",
    space: "O(V)"
  },
  {
    id: 9,
    title: "DFS (Depth First Search)",
    desc: "Explores depth-first before backtracking.",
    best: "O(V + E)",
    average: "O(V + E)",
    worst: "O(V + E)",
    space: "O(V)"
  },
  {
    id: 10,
    title: "Dijkstra's Algorithm",
    desc: "Finds shortest path in a weighted graph using priority queue.",
    best: "O((V + E) log V)",
    average: "O((V + E) log V)",
    worst: "O((V + E) log V)",
    space: "O(V)"
  }
];

export default algorithmsData;
