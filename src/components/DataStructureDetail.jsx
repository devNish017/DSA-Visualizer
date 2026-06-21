import { useParams } from "react-router-dom";
import dataStructuresData from "./dsData";
import ArrayVisualizer from "../visualComponents/ArrayVisualizer";
import StackVisualizer from "../visualComponents/StackVisualizer";
import LinkedListVisualizer from "../visualComponents/LinkedListVisualizer";
import QueueVisualizer from "../visualComponents/QueueVisualizer";
import BinaryTreeVisualizer from "../visualComponents/TreeNodeVisualizer";
import BinarySearchTreeVisualizer from "../visualComponents/BinarySearchTreeVisualizer"; 

export default function DataStructureDetail() {
  const { id } = useParams();
  const data = dataStructuresData.find((item) => item.id === parseInt(id));
const hasVisualizer = data.title === "Array" ||data.title === "Stack" ||data.title==="Linked List"||data.title==="Queue" || data.title==="Binary Tree" || data.title==="Binary Search Tree (BST)"
  return (
    <div className="min-h-screen mt bg-gray-900 text-white p-10">
      <div className="mt-9">

      
      <h1 className="text-4xl font-bold">{data.title}</h1>

      <p className="mt-5 text-lg max-w-2xl">{data.desc}</p>



{data.title === "Array" && <ArrayVisualizer />}
{data.title === "Stack" && <StackVisualizer />}
{data.title === "Linked List" && <LinkedListVisualizer />}
{data.title === "Queue" && <QueueVisualizer />}
{data.title === "Binary Tree" && <BinaryTreeVisualizer/>}
{data.title === "Binary Search Tree (BST)" && <BinarySearchTreeVisualizer/>}

{!hasVisualizer && (
  <p className="mt-10 text-xl">⚡ Detailed visualization coming soon…</p>
)}

    </div>
    </div>
  );
}
