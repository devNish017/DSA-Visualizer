import { useState } from "react";

export default function QueueVisualizer() {
  const [queue, setQueue] = useState([]);
  const [input, setInput] = useState("");
  const [msg, setMsg] = useState("");
  const MAX_SIZE = 6;

  const clearMsg = () => {
    setTimeout(() => setMsg(""), 2000);
  };

  const enqueue = () => {
    if (input.trim() === "") {
      setMsg("Enter a value to enqueue.");
      clearMsg();
      return;
    }
    if (queue.length === MAX_SIZE) {
      setMsg("Overflow: Queue is full.");
      clearMsg();
      return;
    }
    setQueue([...queue, input]);
    setInput("");
    setMsg("");
  };

  const dequeue = () => {
    if (queue.length === 0) {
      setMsg("Underflow: Queue is empty.");
      clearMsg();
      return;
    }
    setQueue(queue.slice(1));
    setMsg("");
  };

  const peek = () => {
    if (queue.length === 0) {
      setMsg("Queue is empty.");
      clearMsg();
      return;
    }
    setMsg(`Front: ${queue[0]}`);
    clearMsg();
  };

  return (
    <div className="mt-10 flex justify-center">
      <div className="flex items-start">

        {/* QUEUE BOX */}
        <div className="w-[520px] min-h-40 border-4 border-black rounded-lg
                        p-4 bg-gray-600 flex items-center gap-3 overflow-x-auto">
          
          {queue.length === 0 ? (
            <p className="text-gray-500 mx-auto">Empty Queue</p>
          ) : (
            queue.map((item, idx) => (
              <div
                key={idx}
                className="min-w-16 h-14 bg-purple-600 text-white rounded-md
                            flex items-center justify-center text-lg font-semibold"
              >
                {item}
              </div>
            ))
          )}
        </div>

        {/* BUTTONS – 20px Right Side */}
        <div className="flex flex-col gap-3 ml-5 w-48">

          {/* Fixed message box */}
          <div className="h-12 flex items-center">
            <div
              className={`px-3 py-2 rounded text-white transition-opacity duration-300
                          ${msg ? "opacity-100 bg-black" : "opacity-0"}`}
            >
              {msg}
            </div>
          </div>

          {/* Input */}
          <input
            placeholder="Value"
            className="px-3 py-2 border rounded"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />

          {/* Buttons */}
          <button
            onClick={enqueue}
            className="px-3 py-2 bg-green-600 text-white rounded"
          >
            Enqueue
          </button>

          <button
            onClick={dequeue}
            className="px-3 py-2 bg-red-600 text-white rounded"
          >
            Dequeue
          </button>

          <button
            onClick={peek}
            className="px-3 py-2 bg-blue-600 text-white rounded"
          >
            Peek
          </button>

        </div>
      </div>
    </div>
  );
}
