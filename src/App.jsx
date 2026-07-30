import { useState } from 'react'


function App() {

  const [color, setColor] = useState("olive")

  return (
    <>
      <div className='w-full h-screen duration-200'
      style={{backgroundColor: color}}
      >
        <h1 className='text-4xl text-red-50 flex justify-center fixed inset-x-0 top-17 font-bold '>Background Changer</h1>
        <div className='flex fixed flex-wrap justify-center bottom-17 inset-x-0 px-2'>
          <div className='flex flex-wrap justify-center bg-white gap-3 rounded-3xl px-3 py-2'>
            <button 
            className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
            style={{backgroundColor: "red"}}
            onClick={() => setColor("red")}
            >Red</button>
            <button 
            onClick={() => setColor("green")}
            className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
            style={{backgroundColor: "green"}}
            >Green</button>
            <button 
            onClick={() => setColor("blue")}
            className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
            style={{backgroundColor: "blue"}}
            >Blue</button>
            <button 
            onClick={() => setColor("black")}
            className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
            style={{backgroundColor: "black"}}
            >Black</button>
            <button 
            onClick={() => setColor("purple")}
            className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
            style={{backgroundColor: "purple"}}
            >Purple</button>
            <button 
            onClick={() => setColor("gray")}
            className='outline-none px-4 py-1 rounded-full text-white shadow-lg'
            style={{backgroundColor: "gray"}}
            >Gray</button>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
