
import { useState, useRef } from "react";

export default function LinkedListVisualizer() {
  const [nodes, setNodes] = useState([
    { id: 1, value: 10 },
    { id: 2, value: 20 },
    { id: 3, value: 30 },
  ]);
  const [input, setInput] = useState("");
  const [msg, setMsg] = useState("");
  const [activeIndex, setActiveIndex] = useState(null);
  const [isTraversing, setIsTraversing] = useState(false);
  const idRef = useRef(4);

  // helpers
  const clearMsg = (t = 2000) => {
    if (!t) return;
    setTimeout(() => setMsg(""), t);
  };

  // insert at head
  const insertHead = () => {
    if (input.trim() === "") {
      setMsg("Enter a value to insert.");
      clearMsg();
      return;
    }
    const newNode = { id: idRef.current++, value: input };
    setNodes([newNode, ...nodes]);
    setInput("");
    setMsg("");
  };

  // insert at tail
  const insertTail = () => {
    if (input.trim() === "") {
      setMsg("Enter a value to insert.");
      clearMsg();
      return;
    }
    const newNode = { id: idRef.current++, value: input };
    setNodes([...nodes, newNode]);
    setInput("");
    setMsg("");
  };

  // delete head
  const deleteHead = () => {
    if (nodes.length === 0) {
      setMsg("Underflow: list is empty.");
      clearMsg();
      return;
    }
    setNodes(nodes.slice(1));
    setMsg("");
  };

  // delete tail
  const deleteTail = () => {
    if (nodes.length === 0) {
      setMsg("Underflow: list is empty.");
      clearMsg();
      return;
    }
    setNodes(nodes.slice(0, -1));
    setMsg("");
  };

  // delete by value (first occurrence)
  const deleteByValue = () => {
    if (input.trim() === "") {
      setMsg("Enter a value to delete.");
      clearMsg();
      return;
    }
    const index = nodes.findIndex((n) => String(n.value) === input.trim());
    if (index === -1) {
      setMsg("Value not found.");
      clearMsg();
      return;
    }
    const newNodes = [...nodes];
    newNodes.splice(index, 1);
    setNodes(newNodes);
    setInput("");
    setMsg("");
  };

  // traverse animation (highlight one-by-one)
  const traverse = async () => {
    if (isTraversing) return;
    if (nodes.length === 0) {
      setMsg("List is empty.");
      clearMsg();
      return;
    }
    setIsTraversing(true);
    setMsg("Traversing...");
    for (let i = 0; i < nodes.length; i++) {
      setActiveIndex(i);
      // wait 600ms
      // eslint-disable-next-line no-await-in-loop
      await new Promise((res) => setTimeout(res, 600));
    }
    setActiveIndex(null);
    setIsTraversing(false);
    setMsg("Traversal finished.");
    clearMsg();
  };

  return (
    <div className="mt-10 flex justify-center">
      <div className="flex items-start">

        {/* LINKED LIST VISUAL */}
        <div className="w-[520px] min-h-40 border-4 border-black rounded-lg
                        p-4 bg-gray-600 flex flex-wrap items-center gap-3">
          {/* nodes horizontally with arrows (→) */}
          {nodes.length === 0 ? (
            <div className="w-full text-center text-gray-600">Empty List</div>
          ) : (
            nodes.map((node, idx) => (
              <div key={node.id} className="flex items-center gap-2">
                <div
                  className={`
                    min-w-16 h-14 bg-slate-800 text-white rounded-md
                    flex items-center justify-center text-lg font-medium
                    transition-all duration-300
                    ${activeIndex === idx ? "ring-4 ring-indigo-300 scale-105" : ""}
                  `}
                >
                  {node.value}
                </div>

                {/* arrow: show for all except last */}
                {idx !== nodes.length - 1 && (
                  <div className="text-white text-2xl select-none">→</div>
                )}
              </div>
            ))
          )}
        </div>

        {/* CONTROLS (right side, 20px gap) */}
        <div className="flex flex-col gap-3 ml-5 w-48">
          {/* fixed message slot */}
          <div className="h-12 flex items-center">
            <div
              className={`px-3 py-2 rounded text-white transition-opacity duration-300
                          ${msg ? "opacity-100 bg-black" : "opacity-0"}`}
            >
              {msg}
            </div>
          </div>

          <input
            type="text"
            placeholder="Value"
            className="px-3 py-2 border rounded"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />

          <button
            onClick={insertHead}
            className="px-3 py-2 bg-green-600 text-white rounded disabled:opacity-50"
            disabled={isTraversing}
          >
            Insert Head
          </button>

          <button
            onClick={insertTail}
            className="px-3 py-2 bg-green-700 text-white rounded disabled:opacity-50"
            disabled={isTraversing}
          >
            Insert Tail
          </button>

          <button
            onClick={deleteHead}
            className="px-3 py-2 bg-red-600 text-white rounded disabled:opacity-50"
            disabled={isTraversing}
          >
            Delete Head
          </button>

          <button
            onClick={deleteTail}
            className="px-3 py-2 bg-red-700 text-white rounded disabled:opacity-50"
            disabled={isTraversing}
          >
            Delete Tail
          </button>

          <button
            onClick={deleteByValue}
            className="px-3 py-2 bg-orange-600 text-white rounded disabled:opacity-50"
            disabled={isTraversing}
          >
            Delete by Value
          </button>

          <button
            onClick={traverse}
            className="mt-2 px-3 py-2 bg-indigo-600 text-white rounded disabled:opacity-50"
            disabled={isTraversing}
          >
            {isTraversing ? "Traversing..." : "Traverse"}
          </button>
        </div>
      </div>
    </div>
  );
}
