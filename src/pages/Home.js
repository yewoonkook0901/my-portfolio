import React from "react";
import { Link } from "react-router-dom";
import "./pageStyle.css";

function Home() {
  return (
    <div className="page-container">
      <div className="page-card" style={{ background: "#f6faff" }}>
        <h1>Welcome to My Portfolio </h1>
        <p style={{ fontSize: "18px", marginBottom: "20px" }}>
         ❤ Mission Statement: In Every Ending, a New Beginning ❤
        </p>

       

        
        <Link to="/about">
          <button
            style={{
              marginTop: "20px",
              padding: "12px 24px",
              backgroundColor: "#bfb3f0ff",
              border: "none",
              borderRadius: "12px",
              color: "white",
              fontSize: "16px",
              cursor: "pointer",
              transition: "all 0.3s ease",
            }}
            onMouseOver={(e) => (e.target.style.backgroundColor = "#da9affff")}
            onMouseOut={(e) => (e.target.style.backgroundColor = "#b6ffffff")}
          >
            Learn More About Me
          </button>
        </Link>
      </div>
    </div>
  );
}

export default Home;
