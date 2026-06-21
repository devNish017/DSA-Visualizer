import { useState } from "react";

class TreeNode {
  constructor(val) {
    this.val = val;
    this.left = null;
    this.right = null;
  }
}

export default function BinarySearchTreeVisualizer() {
  const [root, setRoot] = useState(null);
  const [input, setInput] = useState("");
  const [msg, setMsg] = useState("");
  const [traversal, setTraversal] = useState("");

  const showMsg = (m) => {
    setMsg(m);
    setTimeout(() => setMsg(""), 2000);
  };

  const insertBST = (node, val) => {
    if (!node) return new TreeNode(val);
    if (val < node.val) node.left = insertBST(node.left, val);
    else if (val > node.val) node.right = insertBST(node.right, val);
    return node;
  };

  const insertNode = () => {
    if (input.trim() === "") {
      showMsg("Enter value");
      return;
    }

    const value = Number(input);
    if (isNaN(value)) {
      showMsg("Only numbers allowed");
      return;
    }

    const newRoot = insertBST(root, value);
    setRoot({ ...newRoot });
    setInput("");
  };

  const searchBST = (node, val) => {
    if (!node) return false;
    if (node.val === val) return true;
    if (val < node.val) return searchBST(node.left, val);
    return searchBST(node.right, val);
  };

  const searchNode = () => {
    if (!root) {
      showMsg("Tree empty");
      return;
    }

    const value = Number(input);
    if (isNaN(value)) {
      showMsg("Invalid value");
      return;
    }

    showMsg(searchBST(root, value) ? "Found" : "Not Found");
  };

  const preorder = (node, res = []) => {
    if (!node) return res;
    res.push(node.val);
    preorder(node.left, res);
    preorder(node.right, res);
    return res;
  };

  const inorder = (node, res = []) => {
    if (!node) return res;
    inorder(node.left, res);
    res.push(node.val);
    inorder(node.right, res);
    return res;
  };

  const postorder = (node, res = []) => {
    if (!node) return res;
    postorder(node.left, res);
    postorder(node.right, res);
    res.push(node.val);
    return res;
  };

  const handleTraversal = (type) => {
    if (!root) {
      showMsg("Tree empty");
      return;
    }

    let r = [];
    if (type === "pre") r = preorder(root);
    if (type === "in") r = inorder(root);
    if (type === "post") r = postorder(root);

    setTraversal(r.join(" → "));
  };

  const renderTree = (node, x, y, levelGap = 90, siblingGap = 180) => {
    if (!node) return null;

    const depth = y / levelGap;
    const offset = siblingGap / (depth + 1);
    const leftX = x - offset;
    const rightX = x + offset;
    const childY = y + levelGap;

    return (
      <g>
        <circle cx={x} cy={y} r="22" fill="#16a34a" />
        <text
          x={x}
          y={y}
          dy="6"
          textAnchor="middle"
          fill="white"
          fontSize="16"
          fontWeight="bold"
        >
          {node.val}
        </text>

        {node.left && (
          <>
            <line
              x1={x}
              y1={y + 22}
              x2={leftX}
              y2={childY - 22}
              stroke="black"
              strokeWidth="2"
            />
            {renderTree(node.left, leftX, childY, levelGap, siblingGap)}
          </>
        )}

        {node.right && (
          <>
            <line
              x1={x}
              y1={y + 22}
              x2={rightX}
              y2={childY - 22}
              stroke="black"
              strokeWidth="2"
            />
            {renderTree(node.right, rightX, childY, levelGap, siblingGap)}
          </>
        )}
      </g>
    );
  };

  return (
    <div className="mt-10 flex flex-col">
      <h2 className="text-3xl font-bold mb-4">Binary Search Tree Visualizer</h2>
 {traversal && (
    
        <p className="mt-6 text-lg font-semibold bg-slate-400 px-6 py-3 rounded">
          {traversal}
        </p>
      )}
      <div className="h-10 mb-4">
        <div
          className={`px-4 py-2 bg-black text-white rounded ${
            msg ? "opacity-100" : "opacity-0"
          }`}
        >
          {msg}
        </div>
      </div>

      <div className="flex">
        <div className="bg-gray-600 w-[900px] h-[500px] rounded shadow overflow-auto">
          <svg width="1000" height="500">
            {root && renderTree(root, 500, 50)}
          </svg>
        </div>

        <div className="border-2 rounded ml-4 p-4 flex flex-col gap-3 w-72">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full px-3 py-2 border rounded"
            placeholder="Value"
          />

          <button onClick={insertNode} className="w-full px-4 py-2 bg-green-600 text-white rounded">
            Insert
          </button>

          <button onClick={searchNode} className="w-full px-4 py-2 bg-blue-600 text-white rounded">
            Search
          </button>

          <button onClick={() => handleTraversal("pre")} className="w-full px-4 py-2 bg-purple-600 text-white rounded">
            Preorder
          </button>

          <button onClick={() => handleTraversal("in")} className="w-full px-4 py-2 bg-purple-600 text-white rounded">
            Inorder
          </button>

          <button onClick={() => handleTraversal("post")} className="w-full px-4 py-2 bg-purple-600 text-white rounded">
            Postorder
          </button>
        </div>
      </div>

     
    </div>
  );
}
