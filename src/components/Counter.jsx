import React, { useState } from 'react'

const Counter = () => {
    const [counter,setcounter]=useState(0)
    const increacment=()=>{
        if(counter<10){
        setcounter(counter+1)
    }
        
    }
    const decreaments=()=>{
        if(counter>0)
        setcounter(counter-1)
    

    }
  return (
    <>
    <div className='bg-gray-600 h-30 w-250 items-center ml-50  text-center text-white flex-justify-between'>
        <h1>NUMBER INCREACMENT AND DECREACMENT</h1>
        <p>counter:{counter}</p>
        <button className='bg-amber-700 p-1 rounder' onClick={increacment}>click me +1</button>
    
    <br />
    <div className='flex-'>
        <button className='bg-amber-700 p-1 rounder' onClick={decreaments}>click me -1</button>
        </div>
    </div>
    
    </>
  )
}

export default Counter