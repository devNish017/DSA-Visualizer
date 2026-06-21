import { useParams } from "react-router-dom";
import algorithmsData from "./algoData";
import BubbleSortVisualizer from "../visualComponents/BubbleSortVisualizer";
import SelectionSortVisualizer from "../visualComponents/SelectionSort";
import InsertionSortVisualizer from "../visualComponents/InsertionSort";
import MergeSortVisualizer from "../visualComponents/MergeSortVisualizer";
import BinarySearchVisualizer from "../visualComponents/BinarySearchVisualizer";
import LinearSearchVisualizer from "../visualComponents/LinearSearch";

export default function AlgorithmDetail() {
  const { id } = useParams();
  const data = algorithmsData.find((item) => item.id === parseInt(id));
const hasVisualizer =data.title==="Bubble Sort" ||data.title==="Selection Sort"||data.title==="Insertion Sort" ||data.title==="Merge Sort"||data.title==="Binary Search"||data.title==="Linear Search"
  return (
    <div className="min-h-screen  bg-gray-900 text-white p-10">
      <h1 className=" mt-9 text-4xl font-bold">{data.title}</h1>

      <p className="mt-5 text-lg max-w-2xl">{data.desc}</p>

     {data.title === "Bubble Sort" && <BubbleSortVisualizer />}
     {data.title==="Selection Sort" && <SelectionSortVisualizer/>}
     {data.title==="Insertion Sort" && <InsertionSortVisualizer/>}
     {data.title==="Merge Sort" && <MergeSortVisualizer/>}
     {data.title==="Binary Search" && <BinarySearchVisualizer/>}
     {data.title==="Linear Search" && <LinearSearchVisualizer/>}
    
     
     {!hasVisualizer && (
       <p className="mt-10 text-xl">⚡ Detailed visualization coming soon…</p>
     )}    </div>
  );
}
