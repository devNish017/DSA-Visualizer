import { useState } from "react";

export default function StackVisualizer() {
  const [stack, setStack] = useState([]);
  const [input, setInput] = useState("");
  const [msg, setMsg] = useState("");
  const MAX_SIZE = 5; // stack limit

  const pushItem = () => {
    if (input.trim() === "") {
      setMsg("Enter a number first!");
      return;
    }

    if (stack.length >= MAX_SIZE) {
      setMsg("Overflow! Stack is full.");
      return;
    }

    setStack([...stack, input]);
    setInput("");
    setMsg("");
  };

  const popItem = () => {
    if (stack.length === 0) {
      setMsg("Underflow! Stack is empty.");
      return;
    }

    setStack(stack.slice(1));
    setMsg("");
  };

  const peekItem = () => {
    if (stack.length === 0) {
      setMsg("Stack is empty.");
      return;
    }

    setMsg(`Top Element: ${stack[stack.length-1]}`);
  };

  return (
    <div className="mt-2">

      <div className="flex items-end">

        {/* STACK CONTAINER */}
        <div className="w-44 h-78 border-4 border-black rounded-lg 
                        flex flex-col-reverse items-center justify-start 
                        p-2 gap-2 bg-gray-600">

          {stack.map((item, idx) => (
            <div
              key={idx}
              className="w-39 h-12 bg-indigo-500 text-white flex justify-center 
                         items-center rounded shadow-md transition-all duration-300"
            >
              {item}
            </div>
          ))}
        </div>

        {/* RIGHT SIDE BUTTON + INPUT BOX */}
        <div className="flex flex-col gap-4 ml-5 w-40">
            {/* MESSAGE BOX */}
          <div
            className={`mt-2 text-center text-white p-2 rounded transition-all
                       ${msg ? "opacity-100 bg-black" : "opacity-0"}`}
          >
            {msg}
          </div>

          {/* Input Box */}
          <input
            type="number"
            placeholder="Enter number"
            className="px-3 py-2 border-none  rounded bg-slate-500 text-white"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />

          <button
            className="px-4 py-2 bg-blue-600 text-white rounded"
            onClick={pushItem}
          >
            Push
          </button>

          <button
            className="px-4 py-2 bg-red-600 text-white rounded"
            onClick={popItem}
          >
            Pop
          </button>

          <button
            className="px-4 py-2 bg-green-600 text-white rounded"
            onClick={peekItem}
          >
            Peek
          </button>

          
        </div>
      </div>
    </div>
  );
}
