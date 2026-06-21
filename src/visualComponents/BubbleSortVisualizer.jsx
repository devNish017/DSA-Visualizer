import { useState } from "react";

export default function BubbleSortVisualizer() {
  const [arr, setArr] = useState([40, 10, 30, 20, 50]);
  const [isSorting, setIsSorting] = useState(false);
  const [msg, setMsg] = useState("");

  const showMsg = (m) => {
    setMsg(m);
    setTimeout(() => setMsg(""), 1500);
  };

  // Generate new random array
  const generateArray = () => {
    if (isSorting) return;
    let newArr = Array.from({ length: 8 }, () => Math.floor(Math.random() * 90 + 10));
    setArr(newArr);
  };

  // Delay for animation
  const delay = (ms) => new Promise((res) => setTimeout(res, ms));

  // Bubble Sort Animation
  const bubbleSort = async () => {
    if (isSorting) return;
    setIsSorting(true);

    let newArr = [...arr];
    let n = newArr.length;

    showMsg("Sorting...");

    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        // Highlight comparison
        setArr([...newArr.map((v, idx) => (idx === j || idx === j + 1 ? v + 0.01 : v))]);
        await delay(500);

        if (newArr[j] > newArr[j + 1]) {
          // Swap
          let temp = newArr[j];
          newArr[j] = newArr[j + 1];
          newArr[j + 1] = temp;

          setArr([...newArr]);
          await delay(500);
        }
      }
    }

    showMsg("Sorting Complete!");
    setIsSorting(false);
  };

  return (<>
  
  
    <h2 className="text-3xl font-bold mb-4"></h2>
    <div className="mt-12 flex flex-col items-center">
      <h2 className="text-3xl font-bold mb-4">Bubble Sort Visualizer</h2>

      {/* Message */}
      <div className="h-10 mb-4">
        <div
          className={`px-4 py-2 bg-black text-white rounded shadow 
                      transition-opacity duration-300
                      ${msg ? "opacity-100" : "opacity-0"}`}
        >
          {msg}
        </div>
      </div>

      {/* Bars */}
      <div className="flex gap-3 items-end h-64 bg-gray-600 px-6 py-4 rounded shadow-lg">
        {arr.map((value, i) => (
          <div
            key={i}
            className={`w-10 bg-blue-500 rounded-t text-white flex justify-center
                        items-end text-sm transition-all`}
            style={{
              height: `${value * 2}px`,
              backgroundColor:
                value % 1 !== 0 ? "#ff4d4d" : "#3b82f6", // highlight comparing bars
            }}
          >
            {Math.floor(value)}
          </div>
        ))}
      </div>

      {/* Buttons */}
      <div className="mt-6 flex gap-4">
        <button
          className="px-4 py-2 bg-green-600 text-white rounded"
          onClick={generateArray}
          disabled={isSorting}
        >
          Generate Array
        </button>

        <button
          className="px-4 py-2 bg-purple-600 text-white rounded"
          onClick={bubbleSort}
          disabled={isSorting}
        >
          Bubble Sort
        </button>
      </div>
    </div>
    </>
  );
}
