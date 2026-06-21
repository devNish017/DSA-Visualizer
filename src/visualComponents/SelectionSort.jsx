import { useState } from "react";

export default function SelectionSortVisualizer() {
  const [arr, setArr] = useState([40, 10, 30, 20, 50]);
  const [isSorting, setIsSorting] = useState(false);
  const [msg, setMsg] = useState("");

  const showMsg = (m) => {
    setMsg(m);
    setTimeout(() => setMsg(""), 1500);
  };

  // Create random array
  const generateArray = () => {
    if (isSorting) return;
    let newArr = Array.from({ length: 8 }, () => Math.floor(Math.random() * 90 + 10));
    setArr(newArr);
  };

  const delay = (ms) => new Promise((res) => setTimeout(res, ms));

  const selectionSort = async () => {
    if (isSorting) return;
    setIsSorting(true);
    showMsg("Sorting...");

    let newArr = [...arr];
    let n = newArr.length;

    for (let i = 0; i < n - 1; i++) {
      let minIndex = i;

      for (let j = i + 1; j < n; j++) {
        // Highlight comparing
        setArr([...newArr.map((v, idx) => (idx === j ? v + 0.01 : v))]);
        await delay(300);

        if (newArr[j] < newArr[minIndex]) {
          minIndex = j;
        }
      }

      // Swap smallest element
      let temp = newArr[i];
      newArr[i] = newArr[minIndex];
      newArr[minIndex] = temp;

      setArr([...newArr]);
      await delay(500);
    }

    showMsg("Sorting Complete!");
    setIsSorting(false);
  };

  return (
    <div className="mt-12 flex flex-col items-center">
      <h2 className="text-3xl font-bold mb-4">Selection Sort Visualizer</h2>

      {/* Message */}
      <div className="h-10 mb-4">
        <div
          className={`px-4 py-2 bg-black text-white rounded shadow transition-all duration-300 
            ${msg ? "opacity-100" : "opacity-0"}`}
        >
          {msg}
        </div>
      </div>

      {/* Bars UI */}
      <div className="flex gap-3 items-end h-64 bg-gray-800 px-6 py-4 rounded shadow-lg">
        {arr.map((value, idx) => {
          let color = "#3b82f6"; // normal blue

          if (value % 1 !== 0) color = "#ff4d4d"; // comparing = red

          return (
            <div
              key={idx}
              className="w-10 rounded-t text-white flex justify-center items-end text-sm transition-all"
              style={{
                height: `${Math.floor(value) * 2}px`,
                backgroundColor: color,
              }}
            >
              {Math.floor(value)}
            </div>
          );
        })}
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
          onClick={selectionSort}
          disabled={isSorting}
        >
          Selection Sort
        </button>
      </div>
    </div>
  );
}
