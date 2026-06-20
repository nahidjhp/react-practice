import { useRef } from "react"


 function App() {
  const inputRef = useRef(null);
  const handleClick = () => {
     console.log(inputRef.current.value);
  }

  return (
    <div>
         <input type ="text" ref={inputRef} placeholder="enter your text " className="border border-gray-300 rounded-lg px-3 py-2 "/>

         <button onClick={handleClick} className="bg-yellow-600 text-white font-semibold py-2 m-10">
            show in console
         </button>
    </div>

  )
}

export default App
