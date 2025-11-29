import React from "react";
import "./pageStyle.css";

function About() {
  return (
    <div className="page-container">
      <div className="page-card" style={{ background: "#fffaf0", color: "#444" }}>
        <h1 style={{ color: "#7ce7f6ff" }}>About Me</h1>

        
        <img
          src="3.jpg"
          alt="Huiyu Ren"
          style={{
            width: "180px",
            height: "220px",
            objectFit: "cover",
            borderRadius: "12px",
            margin: "20px 0",
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
          }}
        />

        <h2 style={{ color: "#e89ed9", margin: "10px 0" }}>Huiyu Ren</h2>

        <p
          style={{
            fontSize: "18px",
            lineHeight: "1.8",
            maxWidth: "650px",
            margin: "0 auto",
            color: "#666", 
          }}
        >
          I am a <b style={{ color: "#f1fb92ff" }}>health informatics technology student</b> at Centennial College with a strong passion for 
          <span style={{ color: "#20b2aa" }}> health information systems</span>, 
          <span style={{ color: "#ff69b4" }}> electronic health record (EHR) development</span>, 
          and <span style={{ color: "#ff7f50" }}>healthcare data management and analysis</span>. <br /><br />
          
          I focus on applying <b style={{ color: "#ff5647ff" }}>programming, database design, and IT solutions</b> 
          to drive digital transformation in healthcare, while exploring the integration of 
          <b style={{ color: "#87ceeb" }}> artificial intelligence and data-driven methods</b> in clinical practice. <br /><br />
          
          My goal is to contribute to <span style={{ color: "#ff8c94" }}>innovative health informatics projects</span>, 
          continuously enhance my <b style={{ color: "#9370db" }}>software development and data management skills</b>, 
          and grow into a professional who bridges advanced technology with healthcare.
           
           This paragraph is added for CI/CD testing.

        </p>
      

      </div>
    </div>
  );
}

export default About;
