import React, { useState } from "react";
import axios from "axios";

const Addservice = () => {
  const [form, setForm] = useState({
    _id: "",
    name: "",
    cat: "",
    rating: "",
    price: "",
    phno: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    axios
      .post("http://localhost:3500/add", form)
      .then(() => {
        alert("Service Added Successfully");
        setForm({
          _id: "",
          name: "",
          cat: "",
          rating: "",
          price: "",
          phno: "",
        });
      })
      .catch(() => {
        alert("Error adding service");
      });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add New Service</h2>

      <form onSubmit={handleSubmit} style={{ display: "grid", gap: "10px", width: "250px" }}>
        <input type="number" placeholder="ID" name="_id" value={form._id} onChange={handleChange} required />

        <input type="text" placeholder="Name" name="name" value={form.name} onChange={handleChange} required />

        <input type="text" placeholder="Category" name="cat" value={form.cat} onChange={handleChange} required />

        <input type="number" placeholder="Rating" name="rating" value={form.rating} onChange={handleChange} required />

        <input type="number" placeholder="Price" name="price" value={form.price} onChange={handleChange} required />

        <input type="number" placeholder="Phone Number" name="phno" value={form.phno} onChange={handleChange} required />

        <button
          type="submit"
          style={{
            padding: "10px",
            background: "green",
            color: "white",
            borderRadius: "5px",
            cursor: "pointer",
            border: "none",
          }}
        >
          Add Service
        </button>
      </form>
    </div>
  );
};

export default Addservice;
