import React, { useReducer } from 'react'




const App = () => {
  let [state,dispatch]=useReducer(( state,action)=>{
    if(action.type == "task"){
      
    }

  })

  return (
    <div>App</div>
  )
}

export default App