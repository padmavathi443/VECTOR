// import {useEffect, useState} from 'react'

// const App = () => {
//   let[c,setC]=useState(0)
//   let[m,setM]=useState(0)
//   let[iid,setIID]=useState(-1)

//   let inc=()=>{
//     setC((c)=>c+1)
//   }
//   let start=()=>{
//     if(iid ==-1){
//       setIID(setInterval(inc,1000))
//     }
//   }
//   let stop=()=>{
//     clearInterval(iid)
//     setIID(-1)

//   }
//   let reset=()=>{
//     stop()
//     setM(0)
//     setC(0)
//   }

//   useEffect(()=>{
//     if(c==60){
//       setC(0)
//       setM(m+1)
//     }

//   },[c])
//   return (
//     <div>
//       <h1>{m<10?"0"+m:m}:{c<10?"0"+c:c}</h1>
//       <button onClick={start}>Start</button>
//       <button onClick={stop}>Stop</button>
//       <button onClick={reset}>Reset</button>

//     </div>
//   )
// }

// export default App


// simple intrest 

// import {use, useState} from 'react'



// const App = () => {
//   let[p,setP]=useState("")
//   let[t,setT]=useState("")
//   let[r,setR]=useState("")
//   let[result,setResult]=useState("")

//   let cal=()=>{
//     let si=(p*t*r)/100
//     setResult(si)
//   };
//   return (
//     <div>
//       <h1>Simple in intrest</h1>
//       <input type="text " placeholder='enter a principle' onChange={(e)=>setP(e.target.value)}  value={p}/>
//       <input type="text" placeholder='Enter a rate' onChange={(e)=>setR(e.target.value)} />
//       <input type="text" placeholder='Enter time' onChange={(e)=>setT(e.target.value)} />

//       <button onClick={cal}>calculate</button>
//       <h3> Result:{result}</h3>
//     </div>
//   )
// }

// export default App


// BMI CALCULAter
import {useState} from 'react'

const App = () => {
  let[height,setHeight]=useState("")
  let[weight,setWeight]=useState("")
  let[bmi,setBmi]=useState("")

  let cal=()=>{
    let w=Number(weight)
    let h=Number(height)

    let result=w/(h*h);
    setBmi(result.toFixed(2))
  }

return (
    <div>
      <h1>BMI CAlCULATER</h1>
      <input type="text" placeholder='enter Height' onChange={(e)=>setHeight(e.target.value)}/>
      <input type="text" placeholder='enter weight' onChange={(e)=>setWeight(e.target.value)} />
      <button onClick={cal}>calculate</button>
      <h3>Result:{bmi}</h3>

    </div>
  )
}

export default App




// import {useState} from 'react'

// const App = () => {
//   let[num1,setNum1]=useState("")
//   let[num2,setNum2]=useState("")
//   let[result,setResult]=useState("")
  
//   let add=()=>{
//     setResult(Number(num1)+Number(num2))
//   }

//   let sub=()=>{
//     setResult(Number(num1)-Number(num2))
//   }

//   let mul=()=>{
//     setResult(Number(num1)*Number(num2))

//   }
//   let div=()=>{
//     setResult(Number(num1)/Number(num2))
//   }

//   return (
//     <div>
//       <input type="text" placeholder='enter a numbet' onChange={(e)=>setNum1(e.target.value)} />
//       <input type="text" placeholder='enter a numbet' onChange={(e)=>setNum2(e.target.value)} />

//        <button onClick={add}>ADD</button>
//        <button onClick={sub}>SUB</button>
//        <button onClick={mul}>MUL</button>
//        <button onClick={div}>DIV</button>

//        <h1>Result:{result}</h1>
//     </div>
//   )
// }

// export default App