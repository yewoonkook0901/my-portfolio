import React from "react";
import "./pageStyle.css";

function Projects() {
  return (
    <div className="page-container">
      <div className="page-card" style={{ background: "#b5ead7", width: "85%" }}>
        <h1 style={{ color: "#444" }}>My Projects</h1>
        <p style={{ fontSize: "16px", marginBottom: "30px" }}>
          Here are some projects I have worked on. Each one highlights my role and the outcome.
        </p>

       
        <div style={{ display: "flex", gap: "20px", flexWrap: "wrap", justifyContent: "center" }}>
         
          <div
            style={{
              background: "#fff",
              borderRadius: "15px",
              padding: "20px",
              width: "280px",
              textAlign: "center",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            }}
          >
            <img
              src="1.png"
              alt="Health Data Dashboard"
              style={{ borderRadius: "10px", marginBottom: "15px", width: "100%" }}
            />
            <h3 style={{ color: "#20b2aa" }}>Health Data Dashboard</h3>
            <p style={{ fontSize: "15px", color: "#555" }}>
              <b>Role:</b> Data Analyst <br />
              <b>Result:</b> Built an interactive Tableau dashboard to analyze COVID-19 vaccination by age group in Ontario.
            </p>
          </div>

          
          <div
            style={{
              background: "#fff",
              borderRadius: "15px",
              padding: "20px",
              width: "280px",
              textAlign: "center",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            }}
          >
            <img
              src="2.png"
              alt="SQL Database Query"
              style={{ borderRadius: "10px", marginBottom: "15px", width: "100%" }}
            />
            <h3 style={{ color: "#ff9aa2" }}>SQL Database Query</h3>
            <p style={{ fontSize: "15px", color: "#555" }}>
              <b>Role:</b> Database Developer <br />
              <b>Result:</b> Designed and executed SQL queries to manage inventory data and retrieve business insights.
            </p>
          </div>

          
          <div
            style={{
              background: "#fff",
              borderRadius: "15px",
              padding: "20px",
              width: "280px",
              textAlign: "center",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            }}
          >
            <img
              src="4.png"
              alt="React Portfolio Website"
              style={{ borderRadius: "0px", marginBottom: "20px", width: "100%" }}
            />
            <h3 style={{ color: "#9370db" }}>React Portfolio Website</h3>
            <p style={{ fontSize: "15px", color: "#555" }}>
              <b>Role:</b> Frontend Developer <br />
              <b>Result:</b> Built a personal portfolio website with React Router to showcase projects and skills.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Projects;
