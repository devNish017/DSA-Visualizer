import algorithmsData from "./algoData";
import { Link } from "react-router-dom";

export default function Algorithms() {
  
  return (
    <>
    <div className="flex justify-center items-center h-screen w-screen bg-gray-900">
        <div className="w-full max-w-6xl mt-14 gap-6 flex flex-wrap  justify-center items-center ">
          
          {algorithmsData.map((data) => (
            <Link 
              to={`/algorithm/${data.id}`} 
              key={data.id}
              className="relative w-52 h-52 bg-slate-600 rounded-xl flex flex-col justify-center items-center text-white overflow-hidden cursor-pointer 
            group transition-all"
            >
              
              <h2 className="text-xl font-bold flex text-center z-10">
                {data.title}
               
              </h2>
              <h5 className="font-bold text-green-500">Best : {data?.best}</h5>
              <h5 className="font-bold text-amber-500">Avg : {data?.average}</h5>
              <h5 className="font-bold text-red-500">Worst : {data?.worst}</h5>

              <p
                className="
                   absolute top-0 left-0 right-0 h-full
                  translate-y-full 
                  group-hover:translate-y-0 
                  bg-gray-800 p-4 text-m 
                  flex justify-center items-center 
                  text-center rounded-xl
                  transition-all duration-900 ease-out
                  z-20
                "
              >
                {data.desc}
              </p>

            </Link>
          ))}

        </div>
      </div>
    </>
  );
}
