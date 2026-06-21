import { useState } from "react";

export default function BinarySearchVisualizer() {
  const [array] = useState([3, 8, 12, 19, 27, 35, 42, 56, 70]);
  const [target, setTarget] = useState("");
  const [steps, setSteps] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [found, setFound] = useState(false);

  function recordStep(left, mid, right) {
    setSteps((prev) => [
      ...prev,
      { left, mid, right }
    ]);
  }

  function startSearch() {
    let t = parseInt(target);
    if (isNaN(t)) return;

    let l = 0;
    let r = array.length - 1;

    setSteps([]);
    setCurrentStep(0);
    setFound(false);

    while (l <= r) {
      let m = Math.floor((l + r) / 2);

      recordStep(l, m, r);

      if (array[m] === t) {
        setFound(true);
        break;
      } else if (array[m] < t) {
        l = m + 1;
      } else {
        r = m - 1;
      }
    }
  }

  return (
    <div className="mt-6 p-4 bg-gray-600 rounded-xl shadow-md text-white">
      <h2 className="text-2xl font-bold mb-4">Binary Search Visualizer</h2>

      <input
        type="number"
        value={target}
        onChange={(e) => setTarget(e.target.value)}
        placeholder="Enter number to search"
        className="p-2 border rounded-lg mb-4 w-60"
      />

      <button
        onClick={startSearch}
        className="px-5 ml-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg"
      >
        Start Search
      </button>

      <div className="flex space-x-2 mt-6">
        {array.map((num, index) => {
          let highlight = "bg-purple-400";

          if (steps[currentStep]) {
            let s = steps[currentStep];

            if (index === s.left) highlight = "bg-blue-500";
            if (index === s.mid) highlight = "bg-green-600";
            if (index === s.right) highlight = "bg-red-500";
          }

          return (
            <div
              key={index}
              className={`p-3 w-12 text-center rounded-lg text-white font-semibold ${highlight}`}
            >
              {num}
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex space-x-4">
        <button
          disabled={currentStep <= 0}
          onClick={() => setCurrentStep((p) => p - 1)}
          className="px-4 py-2 bg-gray-300 rounded-lg disabled:opacity-50"
        >
          Previous
        </button>

        <button
          disabled={currentStep >= steps.length - 1}
          onClick={() => setCurrentStep((p) => p + 1)}
          className="px-4 py-2 bg-gray-300 rounded-lg disabled:opacity-50"
        >
          Next
        </button>
      </div>

      {found && (
        <p className="mt-4 text-green-600 font-semibold">
          Target found at highlighted mid index!
        </p>
      )}

      {!found && steps.length > 0 && currentStep === steps.length - 1 && (
        <p className="mt-4 text-red-600 font-semibold">
          Target not found in the array.
        </p>
      )}
    </div>
  );
}
