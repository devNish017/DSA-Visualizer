import Header from "./Header"
import {BrowserRouter as Router,Routes,Route} from "react-router-dom";
import Spline from '@splinetool/react-spline';

export default function Home() {
    return (
        <>
         <div className="bg-slate-400  flex justify-center items-center relative">

<div className="w-full h-screen">
      <Spline scene="https://prod.spline.design/AKiwwS86gPHmffTb/scene.splinecode" />
       </div>

<div className=" text-6xl font-bold  absolute text-amber-50 "> Welcome to DSA Visualizer!</div>
        </div>
        </>
       
        
    )
}
