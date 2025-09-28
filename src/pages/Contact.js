import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./pageStyle.css";

function Contact() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("✅ Thank you! Your message has been submitted.");
    navigate("/"); 
  };

  return (
    <div className="page-container">
      <div
        className="page-card"
        style={{ background: "#c1ddffff", padding: "30px", borderRadius: "15px" }}
      >
        <h1>Contact Me</h1>
        <p>📧 Email: hren11@my.centennialcollege.ca</p>
        <p>📱 Phone: (778) 863-8625</p>

        <form
          onSubmit={handleSubmit}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "15px",
            maxWidth: "500px",
            margin: "20px auto 0",
          }}
        >
          <div style={{ display: "flex", gap: "10px" }}>
            <input
              type="text"
              name="firstName"
              placeholder="First Name"
              value={formData.firstName}
              onChange={handleChange}
              required
              style={{
                flex: 1,
                padding: "10px",
                borderRadius: "8px",
                border: "1px solid #ffffffff",
              }}
            />
            <input
              type="text"
              name="lastName"
              placeholder="Last Name"
              value={formData.lastName}
              onChange={handleChange}
              required
              style={{
                flex: 1,
                padding: "10px",
                borderRadius: "8px",
                border: "1px solid #ccc",
              }}
            />
          </div>

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            style={{
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid #000000ff",
            }}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
            style={{
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid #ccc",
            }}
          />

          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            required
            rows="4"
            style={{
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid #000000ff",
            }}
          />

          <button
            type="submit"
            style={{
              background: "#f4b1f8ff",
              color: "white",
              border: "none",
              padding: "12px",
              borderRadius: "10px",
              cursor: "pointer",
              fontSize: "16px",
              transition: "all 0.3s ease",
            }}
            onMouseOver={(e) => (e.target.style.background = "#ff7b89")}
            onMouseOut={(e) => (e.target.style.background = "#ff9aa2")}
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

export default Contact;
