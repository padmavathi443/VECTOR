import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Additem = () => {
    let [data,setData]=useState({"title":"","desc":"","cat":"","price":"","qty":"","rating":"4","location":"","hotel":"","type":"","img":""})
    let navigate=useNavigate()
    let fun=(e)=>{
        setData({...data,[e.target.name]:e.target.value})
    }
        let fun1=(e)=>{
        setData({...data,"img":e.target.files[0]})
    }
    let add=()=>{
        let fd=new FormData()
        for(let pn in data)
        {
            fd.append(pn,data[pn])
        }
        axios.post("http://localhost:5000/add",fd).then(()=>{
            navigate("/")
        })
    }
  return (
    <div className='form'>
        <input type='text' placeholder='Enter title' name="title" value={data.title} onChange={fun}/>
        <textarea name='desc' value={data.desc} onChange={fun}></textarea>
        <div>
            <input type='radio' value="veg" name='cat' onChange={fun} checked={data.cat=='veg'}/>Veg
             <input type='radio' value="non-veg" name='cat' onChange={fun} checked={data.cat=='non-veg'}/>Non-Veg
        </div>
        <input type='text' placeholder='Enter price' name="price" value={data.price} onChange={fun}/>
        <select value={data.qty} name='qty' onChange={fun}>
            <option value="" disabled>---select---</option>
            <option value="single">Single Plate</option>
            <option value="full">Full Plate</option>
            <option value="family">Family pack</option>
            <option value="jumbo">Jumbo pack</option>

        </select>
        <input type='range' value={data.rating} min={1} max={5} onChange={fun} name='rating'/>{data.rating}

        <input type='text' placeholder='Enter location' name="location" value={data.location} onChange={fun}/>
        <input type='text' placeholder='Enter hotelname' name="hotel" value={data.hotel} onChange={fun}/>
        <input type='text' placeholder='Enter food type' name="type" value={data.type} onChange={fun}/>
        <input type='file' onChange={fun1} name='img'/>
        <button onClick={add}>Add</button>
        
    </div>
  )
}

export default Additem