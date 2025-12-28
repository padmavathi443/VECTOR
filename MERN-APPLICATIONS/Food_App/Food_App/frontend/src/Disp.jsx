import FormControlLabel from "@mui/material/FormControlLabel";
import Switch from "@mui/material/Switch";
import axios from "axios";
import { useEffect, useState } from "react";
const Disp = () => {
  let [data, setData] = useState([]);
  const [veg, setChecked] = useState(false);
  const [sortprice, setChecked1] = useState(false);
  let [foodtype, setFoodtype] = useState("");
  const handleChange = (event) => {
    setChecked(event.target.checked);
  };
  const handleChange1 = (event) => {
    setChecked1(event.target.checked);
  };

  useEffect(() => {
    axios
      .post("http://localhost:5000/filter", {
        cat: veg,
        type: foodtype,
        sort: sortprice,
      })
      .then((res) => {
        setData(res.data);
      });
  }, [veg, sortprice, foodtype]);
  return (
    <div>
      <FormControlLabel
        control={
          <Switch
            checked={veg}
            onChange={handleChange}
            slotProps={{ input: { "aria-label": "controlled" } }}
          />
        }
        label="Veg"
      />
      <FormControlLabel
        control={
          <Switch
            checked={sortprice}
            onChange={handleChange1}
            slotProps={{ input: { "aria-label": "controlled" } }}
          />
        }
        label="Sortbyprice"
      />

      <select onChange={(e) => setFoodtype(e.target.value)} value={foodtype}>
        <option value="">---All---</option>
        <option value="indian">INDIAN</option>
        <option value="south india food">SOUTHINDIAN</option>
        <option value="northindian">NORTHINDIAN</option>
        <option value="chainies">CHAINIES</option>
      </select>

      <div className="con">
        {data.map((obj) => {
          return (
            <div className="card">
              <img
                src={`http://localhost:5000/fimgs/${obj.img}`}
                width={200}
                height={200}
              />
              <h1>{obj.title}</h1>
              <p>Price:{obj.price}</p>
              <p>Cat:{obj.cat}</p>
              <p>Type:{obj.type}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Disp;
