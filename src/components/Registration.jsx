import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useForm from "../hooks/useForm";

const Registration = () => {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleRegistration = (formData) => {
    console.log("Registration Submitted:", formData);

    // Validation: Check if fields are empty
    if (!formData.name || !formData.email || !formData.password) {
      setError("⚠ All fields are required.");
      setSuccess("");
      return;
    }

    // Store user in localStorage
    localStorage.setItem("registeredUser", JSON.stringify(formData));

    setError("");
    setSuccess("🎉 Registration Successful! Redirecting to login...");

    setTimeout(() => {
      navigate("/login");
    }, 1500);
  };

  const { values, handleChange, handleSubmit } = useForm(
    { name: "", email: "", password: "" },
    handleRegistration
  );

  return (
    <div style={{ width: "300px", margin: "30px auto" }}>
      <h2>Student Registration</h2>

      {success && <p style={{ color: "green" }}>{success}</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={values.name}
          onChange={handleChange}
          required
        /><br /><br />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={values.email}
          onChange={handleChange}
          required
        /><br /><br />

        <input
          type="password"
          name="password"
          placeholder="Create Password"
          value={values.password}
          onChange={handleChange}
          required
        /><br /><br />

        <button type="submit">Register</button>
      </form>
    </div>
  );
};

export default Registration;
