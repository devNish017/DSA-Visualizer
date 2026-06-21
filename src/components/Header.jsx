import { Link } from "react-router-dom";

export default function Header() {
  return (
    <>
      <div className=" absolute z-60 ">
        {/* Navbar */}
        <div className="flex items-center gap-6 p-4 text-amber-50 min-w-screen bg-slate-600 shadow-lg shadow-slate-900/50 relative ">
          <h3 className="font-bold pl-9 text-2xl">DSA Visualizer</h3>
<div className="flex gap-14 justify-between ml-60 text-lg font-medium ">
          <Link to="/">Home</Link>
          <Link to="/algorithms">Algorithms</Link>
          <Link to="/data-structure">Data Structure</Link>
</div>
        
          
        </div>
      </div>
    </>
  );
}
