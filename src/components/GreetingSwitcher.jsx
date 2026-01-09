import React, { useState } from 'react'

const GreetingSwitcher = () => {
    const [message,setmessage]=useState("Welcome")
  return (
    <>
    <div className='bg-amber-600 h-40 flex-justify-between text-center p-3'>
    <h1>GreetingSwitcher</h1>
  
    <p>{message}</p>
    
   
    <button className='bg-blue-500 p-1 rounded hover:bg-blue-600 text-white' onClick={()=>setmessage("Welcome")}>Welcome</button>
    <br />
   
    <button className='bg-blue-500 p-1 rounded hover:bg-blue-600 text-white' onClick={()=>setmessage("Good Mornings")}>Good Mornings</button>
    <br />

   
    <button className='bg-blue-500 p-1 rounded hover:bg-blue-600 text-white' onClick={()=>setmessage("Good Nights")}>Good Nights</button>
    <br />
    


    </div>
    
    </>
  )
}

export default GreetingSwitcher