import React, { useState } from "react";
import './App.css';

function App() {
  const [data, setData] = useState([]);
  const [category, setCategory] = useState("");
  const fetchData = async (route) => {
    try {
      const res = await fetch(`http://localhost:5000/api/${route}`);
      const result = await res.json();
      setData(result);
      setCategory(route);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="main-div">
      <div className="main-heading">
      <h1>University Information System</h1></div>
      <div className="btn-container">
      <button onClick={() => fetchData("students")}>Show Students</button>
      <button onClick={() => fetchData("courses")}>Show Courses</button>
      <button onClick={() => fetchData("faculty")}>Show Faculty</button>
      </div>
      
      {data.length > 0 && (
  <ul className="list">
    {data.map((item) => (
      <li key={item.id}>
        {category === "students" && `${item.name} - ${item.major}`}
        {category === "courses" && `${item.title} - ${item.credits} credits`}
        {category === "faculty" && `${item.name} - ${item.department}`}
      </li>
    ))}
  </ul>
)}
      
    </div>
  );
}

export default App;
