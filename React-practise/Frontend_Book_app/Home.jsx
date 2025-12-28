import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import Rating from "@mui/material/Rating";
import axios from "axios";
const Home = () => {
  let [data, setData] = useState([]);
  useEffect(() => {
    axios.get("http://localhost:5000").then((res) => {
      setData(res.data);
    });
  }, []);

  return (
    <div className="con">
      {data.map((obj) => {
        return (
          <div className="card">
            <h1>{obj.title}</h1>
            <p>{obj.desc}</p>
            <p>{obj.pub}</p>
            <p>{obj.cat}</p>
            <h3>{obj.price}</h3>
            <Rating
              name="half-rating-read"
              defaultValue={obj.rating}
              precision={0.5}
              readOnly
            />
          </div>
        );
      })}
    </div>
  );
};

export default Home;
