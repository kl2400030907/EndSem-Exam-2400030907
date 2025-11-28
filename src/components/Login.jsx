import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useForm from "../hooks/useForm";

const Login = () => {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Fake login credentials (you can change later)
  const storedUser = {
    email: "student@example.com",
    password: "12345"
  };

  const handleLogin = (formData) => {
    console.log("Login Submitted:", formData);

    // Simple validation
    if (formData.email === storedUser.email && formData.password === storedUser.password) {
      setError("");
      setSuccess("🎉 Login Successful!");

      setTimeout(() => {
        navigate("/dashboard"); // redirect after success
      }, 1000);
    } else {
      setSuccess("");
      setError("❌ Incorrect email or password. Try again.");
    }
  };

  const { values, handleChange, handleSubmit } = useForm(
    { email: "", password: "" },
    handleLogin
  );

  return (
    <div style={{ width: "300px", margin: "30px auto" }}>
      <h2>Student Login</h2>

      {success && <p style={{ color: "green" }}>{success}</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={values.email}
          onChange={handleChange}
          required
        /><br /><br />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={values.password}
          onChange={handleChange}
          required
        /><br /><br />

        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;
