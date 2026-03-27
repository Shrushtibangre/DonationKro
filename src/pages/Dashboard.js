import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [requests, setRequests] = useState([]);

  const handleDonate = (id) => {
  const amount = prompt("Enter donation amount:");

  if (!amount) return;

  alert(`Donated ₹${amount} successfully`);
};

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/requests")
      .then((res) => setRequests(res.data));
  }, []);

  return (
    <div>
      <h2 style={{ textAlign: "center" }}>Donation Requests</h2>

     { requests
  .filter((req) => req.status === "approved")
  .map((req) => (
        <div className="card" key={req._id}>
          <h3>{req.name}</h3>
          <p>
            <b>Issue:</b> {req.medicalIssue}
          </p>
          <p>
            <b>Status:</b> {req.status}
          </p>
         <button onClick={() => (window.location.href = "/create")}>
        Create Request
      </button>

       <button onClick={() => handleDonate(req._id)}>Donate</button>
        </div>
      ))}
     
    
     
    </div>
  );
}

export default Dashboard;
