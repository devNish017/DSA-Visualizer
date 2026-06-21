import { useState } from "react";

export default function MergeSortVisualizer() {
  const [array, setArray] = useState([38, 27, 43, 3, 9, 82, 10]);
  const [steps, setSteps] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [sorted, setSorted] = useState(false);

  function recordStep(arr, left, right, mergeLeft, mergeRight) {
    setSteps((prev) => [
      ...prev,
      {
        array: [...arr],
        left,
        right,
        mergeLeft,
        mergeRight,
      },
    ]);
  }

  function merge(arr, l, m, r) {
    let leftArr = arr.slice(l, m + 1);
    let rightArr = arr.slice(m + 1, r + 1);
    let i = 0,
      j = 0,
      k = l;

    while (i < leftArr.length && j < rightArr.length) {
      if (leftArr[i] <= rightArr[j]) arr[k++] = leftArr[i++];
      else arr[k++] = rightArr[j++];

      recordStep(arr, l, r, i, j);
    }

    while (i < leftArr.length) {
      arr[k++] = leftArr[i++];
      recordStep(arr, l, r, i, j);
    }

    while (j < rightArr.length) {
      arr[k++] = rightArr[j++];
      recordStep(arr, l, r, i, j);
    }
  }

  function mergeSort(arr, l, r) {
    if (l >= r) return;

    let m = Math.floor((l + r) / 2);

    mergeSort(arr, l, m);
    mergeSort(arr, m + 1, r);
    merge(arr, l, m, r);
  }

  function startMergeSort() {
    let arrCopy = [...array];
    setSteps([]);
    setCurrentStep(0);
    setSorted(false);

    mergeSort(arrCopy, 0, arrCopy.length - 1);
    setSorted(true);
  }

  return (
    <div className="mt-6 p-4 bg-gray-600 rounded-xl shadow-md text-white">
      <h2 className="text-2xl font-bold mb-4">Merge Sort Visualizer</h2>

      <div className="flex space-x-2">
        {array.map((num, index) => {
          let highlight = false;

          if (steps[currentStep]) {
            let s = steps[currentStep];
            if (index >= s.left && index <= s.right) highlight = true;
          }

          return (
            <div
              key={index}
              className={`p-3 w-12 text-center rounded-lg text-white font-semibold ${
                highlight ? "bg-purple-600" : "bg-purple-400"
              }`}
            >
              {steps[currentStep]?.array[index] ?? num}
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex space-x-4">
        <button
          onClick={startMergeSort}
          className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg"
        >
          Start Merge Sort
        </button>

        <button
          disabled={currentStep <= 0}
          onClick={() => setCurrentStep((prev) => prev - 1)}
          className="px-4 py-2 bg-gray-300 rounded-lg disabled:opacity-50"
        >
          Previous
        </button>

        <button
          disabled={currentStep >= steps.length - 1}
          onClick={() => setCurrentStep((prev) => prev + 1)}
          className="px-4 py-2 bg-gray-300 rounded-lg disabled:opacity-50"
        >
          Next
        </button>
      </div>

      {sorted && (
        <p className="mt-4 text-green-600 font-semibold">
          Merge Sort Complete!
        </p>
      )}
    </div>
  );
}
