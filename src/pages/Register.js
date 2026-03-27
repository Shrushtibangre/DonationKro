import { useState } from "react";
import axios from "axios";

function Register() {
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    role: "donor"
  });

  const handleRegister = async () => {
    await axios.post("http://localhost:5000/api/auth/register", data);
    alert("Registered Successfully");
    window.location.href = "/";
  };

  return (
  <div className="container">
    <h2>Register</h2>

    <div style={{
  position: "absolute",
  top: "10px",
  right: "20px",
  fontSize: "20px",
  cursor: "pointer"
}}
onClick={() => window.history.back()}
>
  ❌
</div>

    <form style={{ display: "flex", flexDirection: "column", gap: "15px", marginTop: "20px"}} onSubmit={(e) => {
      e.preventDefault();
      handleRegister();
    }}>

    <input placeholder="Name" onChange={(e) => setData({ ...data, name: e.target.value })} />
    <input placeholder="Email" onChange={(e) => setData({ ...data, email: e.target.value })} />
    <input placeholder="Password" onChange={(e) => setData({ ...data, password: e.target.value })} />

    <select onChange={(e) => setData({ ...data, role: e.target.value })}>
      <option value="donor">Donor</option>
      <option value="receiver">Receiver</option>
    </select>

    <button onClick={handleRegister}>Register</button>
    </form>
  </div>
);
}

export default Register;