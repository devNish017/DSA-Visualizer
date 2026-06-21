import { useState } from "react";

export default function LinearSearchVisualizer() {
  const [array] = useState([15, 3, 22, 9, 41, 7, 30, 12]);
  const [target, setTarget] = useState("");
  const [steps, setSteps] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [found, setFound] = useState(null);

  function startSearch() {
    let t = parseInt(target);
    if (isNaN(t)) return;

    let newSteps = [];
    let isFound = false;

    for (let i = 0; i < array.length; i++) {
      newSteps.push({ index: i });

      if (array[i] === t) {
        isFound = true;
        break;
      }
    }

    setSteps(newSteps);
    setFound(isFound);
    setCurrentStep(0);
  }

  return (
    <div className="mt-6 p-4 bg-gray-600 rounded-xl shadow-md text-white">
      <h2 className="text-2xl font-bold mb-4">Linear Search Visualizer</h2>

      <input
        type="number"
        value={target}
        onChange={(e) => setTarget(e.target.value)}
        placeholder="Enter number to search"
        className="p-2 border rounded-lg mb-4 w-60"
      />

      <button
        onClick={startSearch}
        className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg"
      >
        Start Search
      </button>

      <div className="flex space-x-2 mt-6">
        {array.map((num, index) => {
          let highlight = "bg-purple-400";

          if (steps[currentStep] && steps[currentStep].index === index) {
            highlight = "bg-green-600";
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

      {found === true && currentStep === steps.length - 1 && (
        <p className="mt-4 text-green-600 font-semibold">
          Target found at index {steps[currentStep].index}!
        </p>
      )}

      {found === false && currentStep === steps.length - 1 && (
        <p className="mt-4 text-red-600 font-semibold">
          Target not found in the array.
        </p>
      )}
    </div>
  );
}
