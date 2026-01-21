// let App=()=>{
//   let obj1={"id":101,"name":"padmavathi","age":16,"rollno":"P1","dept":"CSE","Address":"Dharamavaram"}

import { ligatures } from "@fortawesome/free-solid-svg-icons/fa0"

//   return(<div>
//     <p>Id {obj1.id}</p>
//     <p>Name:{obj1.name}</p>
//     <p>Age:{obj1.age}</p>
//     <p>Roll NO:{obj1.rollno}</p>
//     <p>Dept:{obj1.dept}</p>
//     <p>Address:{obj1.Address}</p>
//   </div>)
// }
// export default App

// let App=()=>{
//   let arr=['html','js','css','react','nodejs']
//   return(<div>
//     <ul>
//       {
//         arr.map((str)=><li>{str}</li>)
//       }
//     </ul>
//   </div>)
// }
// export default App

// import Btn from './Btn'
// let App=()=>{
//   let style={"color":"blue","padding":"20px"}
//   return(<div>
//     <Btn label="click" sty={style}/>
    
//   </div>)
// }
// export default App
import Disp from "./Disp"
 let App=()=>{
  let products= [
    {
      id: 1,
      name: "Wireless Bluetooth Headphones",
      category: "Electronics",
      stock: 120,
      brand: "SoundMax",
    },
    {
      id: 2,
      name: "Mechanical Gaming Keyboard",
      category: "Computers",
      stock: 45,
      brand: "KeyForce",
    },
    {
      id: 3,
      name: "4K Ultra HD Monitor",
      category: "Electronics",
      stock: 30,
      brand: "VisionPro",
    }]

    return(
      <div className="container">
        {products.map((products,index)=>(
          <Disp
          key={index}
          id={products.id}
          name={products.name}
          category={products.category}
          stock={products.stock}
          brand={products.brand}/>


        ))}
      </div>
    )
 }
 export default App;
