import React from "react";
import "./pageStyle.css";

function Education() {
  return (
    <div className="page-container">
      <div
        className="page-card"
        style={{ background: "#c7ceea", padding: "30px", borderRadius: "15px" }}
      >
        <h1 style={{ color: "#444", marginBottom: "20px" }}>Education</h1>

        <div
          style={{
            background: "#fff",
            borderRadius: "12px",
            padding: "20px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            textAlign: "left",
            maxWidth: "600px",
            margin: "0 auto",
          }}
        >
          <h2 style={{ margin: "0 0 10px 0", color: "#6a5acd" }}>
            Centennial College
          </h2>
          <p style={{ margin: "5px 0", fontSize: "16px", color: "#333" }}>
            🎓 <b>Program:</b> Health Informatics Technology
          </p>
          <p style={{ margin: "5px 0", fontSize: "16px", color: "#333" }}>
            📅 <b>Period:</b> 2024 – Present
          </p>
          <p style={{ margin: "5px 0", fontSize: "16px", color: "#333" }}>
            📚 <b>Focus:</b> Software Development, Web, and Databases
          </p>
        </div>
      </div>
    </div>
  );
}

export default Education;
