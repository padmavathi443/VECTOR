import { useReducer } from "react";


const App = () => {
  let[state,dispatch]=useReducer((state,action)=>{
    if(action.type=="c1inc"){
      return{...state,"c1":state.c1+1}
    }
    else if(action.type=="c1dec"){
      if(state.c1>0){
        return{...state,"c1":state.c1-1}
      }
      else{
        return state
      }
    }

    else if(action.type=="c1reset"){
      return{...state,"c1":0}

    }

    else if(action.type=="c2inc"){
      return{...state,"c2":state.c2+1}
  
      
    }
    else if(action.type=="c2dec"){
      if(state.c2>0){
        return{...state,"c2":state.c2-1}
      }
      else{
        return state

      }
    }

    else if(action.type=="c2reset"){
      return{...state,"c2":0}
    }

    else if(action.type=="c3inc"){
      return{...state,"c3":state.c3+1}
    }
    else if(action.type=="c3dec"){
      if(state.c3>0){
      return{...state,"c3":state.c3-1}
      }
      else{
        return state
      }
    }
    else if(action.type=="c3reset"){
      return{...state,"c3":0}
    }
    else{
      return state
    }

  },{"c1":0,"c2":0,"c3":0,"c4":0})


  return (
    <div>
      <h1>{state.c1}</h1>
      <div>
      <button onClick={()=>dispatch({"type":"c1inc"})}>INC</button>
      <button onClick={()=>dispatch({"type":"c1dec"})}>DEC</button>
      <button onClick={()=>dispatch({"type":"c1reset"})}>RESET</button>
      </div>
      
       <h1>{state.c2}</h1>
      <div>
      <button onClick={()=>dispatch({"type":"c2inc"})}>INC</button>
      <button onClick={()=>dispatch({"type":"c2dec"})}>DEC</button>
      <button onClick={()=>dispatch({"type":"c2reset"})}>RESET</button>
      </div>

       <h1>{state.c3}</h1>
      <div>
      <button onClick={()=>dispatch({"type":"c3inc"})}>INC</button>
      <button onClick={()=>dispatch({"type":"c3dec"})}>DEC</button>
      <button onClick={()=>dispatch({"type":"c3reset"})}>RESET</button>
      </div>
    </div>
  )
}

export default App