import { useState } from "react";
import axios from "axios";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    const res = await axios.post("http://localhost:5000/api/auth/login", {
      email,
      password,
    });

    localStorage.setItem("token", res.data.token);
    alert("Login Success");
    window.location.href = "/dashboard";
  };

  return (
    <div className="container">
      <div
        style={{
          position: "absolute",
          top: "10px",
          right: "20px",
          fontSize: "20px",
          cursor: "pointer",
        }}
        onClick={() => window.history.back()}
      >
        ❌
      </div>
      <h2>Login</h2>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "15px",
          marginTop: "20px",
        }}
      >
        <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
        {/* <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />
      </div> */}
        <input
          type={showPassword ? "text" : "password"}
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <label style={{ display: "flex", alignItems: "center", gap: "5px" }}>
          <input
            type="checkbox"
            checked={showPassword}
            onChange={() => setShowPassword(!showPassword)}
          />
          Show Password
        </label>
      </div>

      <button onClick={handleLogin}>Login</button>

      <p
        style={{ cursor: "pointer", color: "blue" }}
        onClick={() => (window.location.href = "/register")}
      >
        New user? Register
      </p>
    </div>
  );
}

export default Login;
