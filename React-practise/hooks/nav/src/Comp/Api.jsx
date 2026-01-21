import React from 'react'
import axios, { Axios } from 'axios'
import { useEffect,useState } from 'react'
import { use } from 'react'

const Api = () => {
  let[data,setData]=useState([])
  useEffect(()=>{
    axios.get("https://fakestoreapi.com/products").then((res)=>{
      setData(res.data)
    })

  },[])
  return (
    <div>
      <table border={1}>
        <tr><th>ID</th><th>Title</th><th>price</th><th>description</th><th>category</th><th>image</th></tr>
        {
          data.map((obj)=>{
            return <tr>
              <td>{obj.id}</td>
              <td>{obj.title}</td>
                  <td>{obj.price}</td>
                      <td>{obj.description}</td>
                      <td>{obj.image}</td>
              
            </tr>
          })
        }

      </table>
    </div>
  )
}

export default Api