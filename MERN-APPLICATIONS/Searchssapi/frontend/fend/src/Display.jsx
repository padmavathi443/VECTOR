

// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const Display = () => {
//   const [data, setData] = useState([]);
//   const [search, setSearch] = useState("");
//   const [filtered, setFiltered] = useState([]);

//   // Load all data at the beginning
//   useEffect(() => {
//     axios
//       .get("http://localhost:3500/")
//       .then((res) => {
//         setData(res.data);
//         setFiltered(res.data); // show all cards initially
//       })
//       .catch(() => {
//         console.log("Error loading data");
//       });
//   }, []);

//   // Search button click
//   const handleSearch = () => {
//     const value = search.toLowerCase();

//     const result = data.filter((item) => {
//       return (
//         item.name.toLowerCase().includes(value) ||
//         item.cat.toLowerCase().includes(value) ||
//         String(item.rating).includes(value) ||
//         String(item.price).includes(value) ||
//         String(item._id).includes(value)
//       );
//     });

//     setFiltered(result);
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       {/* Search bar and button */}
//       <input
//         type="text"
//         placeholder="Search by category, name, rating..."
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//         style={{
//           width: "250px",
//           padding: "10px",
//           borderRadius: "5px",
//           border: "1px solid gray",
//           marginRight: "10px",
//         }}
//       />

//       <button
//         onClick={handleSearch}
//         style={{
//           padding: "10px 20px",
//           border: "none",
//           backgroundColor: "blue",
//           color: "white",
//           borderRadius: "5px",
//           cursor: "pointer",
//         }}
//       >
//         Search
//       </button>

//       <div
//         style={{
//           display: "flex",
//           flexWrap: "wrap",
//           gap: "20px",
//           marginTop: "20px",
//         }}
//       >
//         {filtered.map((obj) => (
//           <div
//             key={obj._id}
//             style={{
//               width: "300px",
//               padding: "25px",
//               border: "1px solid #ccc",
//               borderRadius: "10px",
//               boxShadow: "0px 0px 8px rgba(0,0,0,0.1)",
//               backgroundColor: "#fff",
//             }}
//           >
//             <h3>{obj.name}</h3>
//             <p><b>Category:</b> {obj.cat}</p>
//             <p><b>Rating:</b>{obj.rating}</p>
//             <p><b>Price:</b> ₹{obj.price}</p>
//             <p><b>Phone:</b> {obj.phno}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Display;

// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const Display = () => {
//   const [data, setData] = useState([]);
//   const [search, setSearch] = useState("");
//   const [filtered, setFiltered] = useState([]);

//   useEffect(() => {
//     axios
//       .get("http://localhost:3500/")
//       .then((res) => {
//         setData(res.data);
//         setFiltered(res.data);
//       })
//       .catch(() => {
//         console.log("Error loading data");
//       });
//   }, []);

//   const handleSearch = () => {
//     const value = search.toLowerCase();
//     const result = data.filter((item) => {
//       return (
//         item.name.toLowerCase().includes(value) ||
//         item.cat.toLowerCase().includes(value) ||
//         String(item.rating).includes(value) ||
//         String(item.price).includes(value) ||
//         String(item._id).includes(value)
//       );
//     });
//     setFiltered(result);
//   };

//   return (
//     <div
//       style={{
//         padding: "20px",
//         minHeight: "100vh",
    
//       }}
//     >
//       {/* Search bar */}
//       <input
//         type="text"
//         placeholder="Search by category, name, rating..."
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//         style={{
//           width: "250px",
//           padding: "10px",
//           borderRadius: "5px",
//           border: "1px solid gray",
//           marginRight: "10px",
//         }}
//       />

//       <button
//         onClick={handleSearch}
//         style={{
//           padding: "10px 20px",
//           border: "none",
//           backgroundColor: "blue",
//           color: "white",
//           borderRadius: "5px",
//           cursor: "pointer",
//         }}
//       >
//         Search
//       </button>

//       {/* Cards section */}
//       <div
//         style={{
//           display: "flex",
//           flexWrap: "wrap",
//           gap: "25px",
//           marginTop: "20px",
//           justifyContent: "center",
//         }}
//       >
//         {filtered.map((obj) => (
//           <div
//             key={obj._id}
//             style={{
//               width: "300px",
//               padding: "25px",
//               borderRadius: "20px",
//               background: "rgba(255, 255, 255, 0.6)",
//               backdropFilter: "blur(10px)",
//               border: "1px solid rgba(255, 255, 255, 0.3)",
//               boxShadow: "0 4px 20px rgba(0, 0, 0, 0.15)",
//               transition: "transform 0.3s ease, box-shadow 0.3s ease",
//               cursor: "pointer",
//             }}
//             onMouseEnter={(e) => {
//               e.currentTarget.style.transform = "scale(1.05)";
//               e.currentTarget.style.boxShadow =
//                 "0 8px 28px rgba(0, 0, 0, 0.2)";
//             }}
//             onMouseLeave={(e) => {
//               e.currentTarget.style.transform = "scale(1)";
//               e.currentTarget.style.boxShadow =
//                 "0 4px 20px rgba(0, 0, 0, 0.15)";
//             }}
//           >
//             <h3
//               style={{
//                 fontSize: "22px",
//                 fontWeight: "700",
//                 marginBottom: "10px",
//                 color: "#333",
//               }}
//             >
//               {obj.name}
//             </h3>

//             <p style={{ margin: "6px 0", fontSize: "16px", color: "#555" }}>
//               <b>Category:</b> {obj.cat}
//             </p>

//             <p style={{ margin: "6px 0", fontSize: "16px", color: "#444" }}>
//               <b>Rating:</b> ⭐ {obj.rating}
//             </p>

//             <p style={{ margin: "6px 0", fontSize: "16px", color: "#444" }}>
//               <b>Price:</b> ₹{obj.price}
//             </p>

//             <p style={{ margin: "6px 0", fontSize: "16px", color: "#444" }}>
//               <b>Phone:</b> {obj.phno}
//             </p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Display;

import React, { useState, useEffect } from "react";
import axios from "axios";

const Display = () => {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [filtered, setFiltered] = useState([]);

  // Load all data
  const loadData = () => {
    axios
      .get("http://localhost:3500/")
      .then((res) => {
        setData(res.data);
        setFiltered(res.data);
      })
      .catch(() => {
        console.log("Error loading data");
      });
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSearch = () => {
    const value = search.toLowerCase();
    const result = data.filter((item) => {
      return (
        item.name.toLowerCase().includes(value) ||
        item.cat.toLowerCase().includes(value) ||
        String(item.rating).includes(value) ||
        String(item.price).includes(value) ||
        String(item._id).includes(value)
      );
    });
    setFiltered(result);
  };

  return (
    <div
      style={{
        padding: "20px",
        minHeight: "100vh",
      }}
    >
      {/* Search bar */}
      <input
        type="text"
        placeholder="Search by category, name, rating..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "250px",
          padding: "10px",
          borderRadius: "5px",
          border: "1px solid gray",
          marginRight: "10px",
        }}
      />

      <button
        onClick={handleSearch}
        style={{
          padding: "10px 20px",
          border: "none",
          backgroundColor: "blue",
          color: "white",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Search
      </button>

      {/* Cards section */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "25px",
          marginTop: "20px",
          justifyContent: "center",
        }}
      >
        {filtered.map((obj) => (
          <div
            key={obj._id}
            style={{
              width: "300px",
              padding: "25px",
              borderRadius: "20px",
              background: "rgba(255, 255, 255, 0.6)",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255, 255, 255, 0.3)",
              boxShadow: "0 4px 20px rgba(0, 0, 0, 0.15)",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.05)";
              e.currentTarget.style.boxShadow =
                "0 8px 28px rgba(0, 0, 0, 0.2)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow =
                "0 4px 20px rgba(0, 0, 0, 0.15)";
            }}
          >
            <h3
              style={{
                fontSize: "22px",
                fontWeight: "700",
                marginBottom: "10px",
                color: "#333",
              }}
            >
              {obj.name}
            </h3>

            <p style={{ margin: "6px 0", fontSize: "16px", color: "#555" }}>
              <b>Category:</b> {obj.cat}
            </p>

            <p style={{ margin: "6px 0", fontSize: "16px", color: "#444" }}>
              <b>Rating:</b> ⭐ {obj.rating}
            </p>

            <p style={{ margin: "6px 0", fontSize: "16px", color: "#444" }}>
              <b>Price:</b> ₹{obj.price}
            </p>

            <p style={{ margin: "6px 0", fontSize: "16px", color: "#444" }}>
              <b>Phone:</b> {obj.phno}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Display;

