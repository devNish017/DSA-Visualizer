import { useState } from "react";

export default function ArrayVisualizer() {
  const [arr, setArr] = useState([10, 20, 30, 40]);
  const [del,setdel]=useState("");

  const handleAdd = () => {
    const num = Math.floor(Math.random() * 100);
    setArr([...arr, num]);
    setdel("");
  };
  const sorry=()=>{
    setdel("Sorry! you can't delete any element from array you only allow to insert");

  }

  return (
    <div className="mt-10">
      <h2 className="text-2xl mb-4 font-bold">Array Visualizer</h2>
  <div className="h-6 flex items-center">
       <div
          className={`
            px-4 py-2 bg-red-600 text-white rounded shadow-lg w-fit 
            transition-opacity duration-300
            ${del ? "opacity-100" : "opacity-0"}
          `}
        >
            {del}
        </div>
        </div>
    


      <div className="flex gap-4 flex-wrap mt-3">
        {arr.map((item, idx) => (
          <div
            key={idx}
            className="w-16 h-16 bg-blue-500 text-white flex justify-center 
                       items-center text-xl rounded transition-all duration-300"
          >
            {item}
          </div>
        ))}
      </div>

      <button
        onClick={handleAdd}
        className="mt-6 px-4 py-2 bg-green-600 text-white rounded"
      >
        Insert
      </button>


      <button
        onClick={sorry}
        className="mt-6 px-4 ml-5 py-2 bg-red-600 text-white rounded"
      >
        Delete
      </button>
    </div>
  );
}
