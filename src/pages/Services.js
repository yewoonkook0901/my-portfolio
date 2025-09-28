import React from "react";
import "./pageStyle.css";

function Services() {
  return (
    <div className="page-container">
      <div
        className="page-card"
        style={{ background: "#f6faff", padding: "30px", borderRadius: "15px" }}
      >
        <h1 style={{ marginBottom: "20px", color: "#444" }}>Services</h1>
        <p style={{ marginBottom: "30px", color: "#555" }}>
          Here are some of the services I can provide:
        </p>

       
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "20px",
          }}
        >
        
          <div
            style={{
              background: "#fff",
              padding: "20px",
              borderRadius: "12px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
              textAlign: "center",
            }}
          >
            <h2 style={{ color: "#6aafebff" }}>💻 Web Development</h2>
            <p style={{ color: "#333", fontSize: "15px" }}>
              Building responsive websites with React, HTML, CSS, and JavaScript.
            </p>
          </div>

          
          <div
            style={{
              background: "#fff",
              padding: "20px",
              borderRadius: "12px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
              textAlign: "center",
            }}
          >
            <h2 style={{ color: "#f782ceff" }}>🗄️ Database Design</h2>
            <p style={{ color: "#333", fontSize: "15px" }}>
              Designing relational databases with SQL, ERD modeling, and optimization.
            </p>
          </div>

         
          <div
            style={{
              background: "#fff",
              padding: "20px",
              borderRadius: "12px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
              textAlign: "center",
            }}
          >
            <h2 style={{ color: "#ffed46ff" }}>📊 Data Analysis</h2>
            <p style={{ color: "#333", fontSize: "15px" }}>
              Analyzing healthcare and business data using Excel, Tableau, and Python.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Services;
