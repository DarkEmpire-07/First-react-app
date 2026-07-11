import React from 'react'
import { use } from 'react'
import { useState } from 'react'
import './Card.css'

const card = () => {
    const [count, setCount] = useState(0)
  return (
    <>
    <div className='ccard'>
        <p>The count is  <span>{count}</span> </p>
        <div>
        <button onClick={()=>{setCount(count+1)}} style={{color:"green"}}>Increase</button>
        <button onClick={()=>{setCount(count-1)}} style={{color:"blue"}}>Decrease</button>
        <button onClick={()=>{setCount(0)}} style={{color:"red"}}>Reset</button>
    </div>
    </div>
    </>
  )
}

export default card
