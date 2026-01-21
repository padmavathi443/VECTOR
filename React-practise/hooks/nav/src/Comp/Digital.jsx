
import { useState,useEffect } from 'react'

const Digital = () => {
  let[time,setTime]=useState(new Date())
  let updtime=()=>{
    setTime(new Date())
  }
   useEffect(()=>{
    setInterval(updtime,1000)
   },[])
  return (
    <div className='dig'>
      <div>{time.toLocaleTimeString()}</div>
      <span>{time.toDateString()}</span>
    </div>
  )
}

export default Digital