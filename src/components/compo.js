import React, { useState } from "react";
import "../styles/Form.css";       
import formStyles from "../styles/Form.module.css"; 

const Form = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(Form submitted! Name: ${formData.name}, Email: ${formData.email});
  };

  
  const inlineContainer = {
    backgroundColor: "#f4f4f4",
    padding: "20px",
    borderRadius: "8px",
    margin: "20px auto",
    width: "300px",
    textAlign: "center",
  };

  const inlineInput = {
    margin: "8px 0",
    padding: "8px",
    width: "100%",
  };

  return (
    <div>
      {/* External CSS */}
      <form onSubmit={handleSubmit} className="form-container">
        <h2 className="form-title">Form with External CSS</h2>

        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          className="form-input"
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="form-input"
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          className="form-input"
        />
        <button type="submit" className="form-btn">Submit</button>
      </form>

      {/* Inline Styling */}
      <form onSubmit={handleSubmit} style={inlineContainer}>
        <h2 style={{ color: "green" }}>Form with Inline Styling</h2>

        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          style={inlineInput}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          style={inlineInput}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          style={inlineInput}
        />
        <button type="submit" style={{ ...inlineInput, backgroundColor: "green", color: "white" }}>
          Submit
        </button>
      </form>

      {/* CSS Modules */}
      <form onSubmit={handleSubmit} className={formStyles.formContainer}>
        <h2 className={formStyles.formTitle}>Form with CSS Modules</h2>

        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          className={formStyles.formInput}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className={formStyles.formInput}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          className={formStyles.formInput}
        />
        <button type="submit" className={formStyles.formBtn}>
          Submit
        </button>
      </form>
    </div>
  );
};

export default Form