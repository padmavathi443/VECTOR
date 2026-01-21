import React, { useState } from 'react'
import { useEffect } from 'react'

const Stop = () => {
  let[c,setC]=useState(0)
  let[iid,setIID]=useState(-1)
  let[m,setM]=useState(0)
  let inc=()=>{
    setC((c)=>c+1)

  }
  let start=()=>{
    if(iid== -1){
      setIID(setInterval(inc,1000))
    }
  }
  let stp=()=>{
    clearInterval(iid)
    setIID(-1)
  }
  let reset=()=>{
    stop()
    setC(0)
    setM(0)
  }
 useEffect(()=>{
  if(c==60){
    setC(0)
    setM(m+1)


  }

 },[c]) 
  
  return (
    <div className='watch'>
      <h1>{m<10?"0"+m:m}:{c<10?"0"+c:c}</h1>
      <button onClick={start}>start</button>
      <button onClick={stp}>Stop</button>
      <button onClick={reset}>Reset</button>
    </div>
  )
}

export default Stop