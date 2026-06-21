import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './components/Home'


import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from './components/Header'

import Algorithms from "./components/Algorithms";
import DataStructure from "./components/DataStructure";
import AlgorithmDetail from './components/AlgorithmDetail'
import DataStructureDetail from './components/DataStructureDetail' 

export default function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/algorithms" element={<Algorithms />} />
        <Route path="/data-structure" element={<DataStructure />} />
        <Route path="/algorithm/:id" element={<AlgorithmDetail />} />
         <Route path="/data-structure/:id" element={<DataStructureDetail />} /> 
        
      </Routes>
    </BrowserRouter>
  );
}
