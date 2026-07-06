import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [color,setcolor] = useState("white")
  return (
    <div
      className=" min-h-screen flex items-center justify-center text-white border-4 border-blue-800"
      style={{ backgroundColor: color }}
    >
      <div className="h-44 bg-amber-900 border-8 border-black p-4 space-x-2 flex flex-wrap">
        <button
          className="bg-red-500 h-[50px] w-[50px] border-2 border-black"
          onClick={() => setcolor("red")}
        >
          Red
        </button>
        <button
          onClick={() => setcolor("green")}
          className="bg-green-700 rounded-md h-[50px] w-[50px] border-2 border-black"
        >
          Green
        </button>
        <button
          onClick={() => setcolor("blue")}
          className="bg-blue-600 rounded-md h-[50px] w-[50px] border-2 border-black"
        >
          Blue
        </button>
        <button
          onClick={() => setcolor("lightBlue")}
          className="bg-cyan-500 rounded-md h-[50px] w-[50px] border-2 border-black"
        >
          Light Blue
        </button>
        <button
          onClick={() => setcolor("gray")}
          className="bg-gray-600 rounded-md h-[50px] w-[50px] border-2 border-black"
        >
          Gray
        </button>
        <button
          onClick={() => setcolor("yellow")}
          className="bg-yellow-300 rounded-md h-[50px] w-[50px] border-2 border-black"
        >
          Yellow
        </button>
        <button
          onClick={() => setcolor("pink")}
          className="bg-pink-400 rounded-md h-[50px] w-[50px] border-2 border-black"
        >
          Pink
        </button>
        <button
          onClick={() => setcolor("purple")}
          className="bg-purple-800 rounded-md h-[50px] w-[50px] border-2 border-black"
        >
          Purple
        </button>
        <button
          onClick={() => setcolor("teal")}
          className="bg-teal-600 rounded-md h-[50px] w-[50px] border-2 border-black"
        >
          Teal
        </button>
        <button
          onClick={() => setcolor("white")}
          className="bg-white rounded-md h-[50px] w-[50px] border-2 border-black text-black"
        >
          White
        </button>
        <button
          onClick={() => setcolor("black")}
          className="bg-black rounded-md h-[50px] w-[50px]"
        >
          Black
        </button>
      </div>
    </div>
  );
}


export default App
