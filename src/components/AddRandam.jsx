import React, { useState } from 'react'

const AddRandam = () => {
    const [number,setnumber]=useState([])
     const addRandomNumber = () => {
    const random = Math.floor(Math.random()*100)+1
    setnumber([...number,random])
  }
    const resetnumber=()=>{
        setnumber([])
    }
  return (
    <>
    <div className='bg-red-500 items-center text-center text-white'>
        <h1>AddRandam</h1>
        <button className='bg-amber-700 p-1 rounder' onClick={addRandomNumber}>addnumber</button>
        <br />
        <button className='bg-amber-700 p-1 rounder' onClick={resetnumber}> reset</button>
        <ul>
           {number.map((num,index)=>(
          <li key={index}>{num}</li>
        ))}
     
        </ul>
    </div>
    
    </>
  )
}

export default AddRandam