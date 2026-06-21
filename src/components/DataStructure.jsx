import dataStructuresData from "./dsData"
import { Link } from "react-router-dom";
export default function DataStructure(){

    return(

        <>
        <div className="flex justify-center items-center h-screen w-screen bg-gray-900">
        <div className="w-full max-w-6xl mt-14 gap-6 flex flex-wrap justify-center items-center ">

          {dataStructuresData.map((data) => (
            <Link to={`/data-structure/${data.id}`} 
              key={data.id}
              className="relative w-52 h-52 bg-slate-600 rounded-xl flex flex-col justify-center items-center text-white overflow-hidden cursor-pointer group transition-all"
            >
              <h2 className="z-5 text-xl font-bold text-center ">{data.title}</h2>
              <div className="bottom-1  absolute bg-slate-600 flex justify-center items-center rounded-xl">
  <img src={data.icon} alt={data.title} className="w-42 h-20" />
</div>



              <p
                className="
                 absolute top-0 left-0 right-0 h-full
                  translate-y-full 
                  group-hover:translate-y-0 
                  bg-gray-800 p-4 text-m 
                  flex justify-center items-center 
                  text-center rounded-xl
                  transition-all duration-900 ease-out
                  z-15
                "
              >
                {data.desc}
              </p>
            </Link>
          ))}

        </div>
      </div>
        </>
    )
}