import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Login from "./components/Login";
import Registration from "./components/Registration";

const App = () => {
  return (
    <BrowserRouter>
      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <h1>Student Portal</h1>

        {/* Navigation */}
        <nav style={{ marginBottom: "20px" }}>
          <Link to="/login" style={{ marginRight: "20px" }}>Login</Link>
          <Link to="/register">Registration</Link>
        </nav>

        {/* Routes */}
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Registration />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;
