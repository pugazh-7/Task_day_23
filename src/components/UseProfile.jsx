import React, { useState } from 'react'

const UseProfile = () => {
    const [user,setuser]=useState({name:"guest",city:"unKnow"})
  return (
    <>
    <div className="bg-black h-20 text-white flex items-center justify-center">
    <h1 className="text-xl font-bold text-center">name:{user.name}</h1>
    
    
        <p className="text-sm">
 <span className="font-semibold">City:</span> {user.city}
        </p>
    <button  className="bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded" onClick={()=>setuser({...user,name:"Pugazh"})}>set a username</button>
    <button className="bg-green-600 hover:bg-green-700 px-3 py-1 rounded" onClick={()=>setuser({...user,city:"chennai"})}>set a city</button>
    <button className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded" onClick={()=>setuser({name:"guest",city:"unKnown"})}>reset</button>
    </div>
    </>
  )
}

export default UseProfile