import arrayImg from "../assets/ds/array.png"
import stackImg from "../assets/ds/stack.png"
import queueImg from "../assets/ds/queue.png"
import linkedlistImg from "../assets/ds/linkedlist.png"
import treeImg from "../assets/ds/tree.png"
import bstImg from "../assets/ds/bst.png"
import graphImg from "../assets/ds/graph.png"
import heapImg from "../assets/ds/heap.png"
import hashmapImg from "../assets/ds/hashmap.png"
import trieImg from "../assets/ds/trie.png"
const dataStructuresData = [
  {
    id: 1,
    title: "Array",
    desc: "Linear data structure storing elements in contiguous memory. Fast indexing but expensive insertion/deletion in middle.",
  icon:arrayImg,
  },
  {
    id: 2,
    title: "Linked List",
    desc: "Dynamic linear structure where each node stores data and address of the next node. Efficient insertion and deletion."
  ,icon:linkedlistImg,
  },
  {
    id: 3,
    title: "Stack",
    desc: "Follows LIFO (Last In First Out). Used for function calls, undo operations, and expression evaluation."
   , icon:stackImg,
  },
  {
    id: 4,
    title: "Queue",
    desc: "Follows FIFO (First In First Out). Used for scheduling, buffers, and BFS traversal."
  ,icon:queueImg,
  },
  {
    id: 5,
    title: "Binary Tree",
    desc: "Hierarchical structure where each node has up to two children. Used in expression parsing and hierarchies."
,icon:treeImg,

      },
  {
     id: 6,
    title: "Binary Search Tree (BST)",
    desc: "Binary tree with sorted structure allowing fast search, insert, and delete in O(log n)."
,icon:bstImg,
    
      },
  {
    id: 7,
    title: "Hash Table",
    desc: "Stores key-value pairs with average O(1) lookup. Used for fast searching and caching."
,icon:hashmapImg,

     },
  {
    id: 8,
    title: "Heap",
    desc: "Complete binary tree used to implement priority queues. Efficient for max/min retrieval."
 , icon:heapImg,
  },
  {
    id: 9,
    title: "Trie",
    desc: "Tree-based structure for fast string and prefix searching. Used in autocomplete and dictionaries."
  , icon:trieImg,
  },
  {
    id: 10,
    title: "Graph",
    desc: "Nodes connected via edges. Models networks, maps, social graphs. Basis for BFS, DFS, Dijkstra, etc."
    ,icon:graphImg,
  }
];

export default dataStructuresData;
