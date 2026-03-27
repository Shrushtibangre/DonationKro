import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [requests, setRequests] = useState([]);

  const [selectedRequest, setSelectedRequest] = useState(null);
  const [showPayment, setShowPayment] = useState(false);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/requests")
      .then((res) => setRequests(res.data));
  }, []);

  const handlePayment = (method) => {
    const amount = prompt("Enter amount");

    if (!amount) return;

    alert(`${method} Payment Successful for ₹${amount}`);
    setShowPayment(false);
  };

  return (
    <div>
      <h2 style={{ textAlign: "center" }}>Donation Requests</h2>

      <button
        style={{
          padding: "10px 15px",
          background: "#4CAF50",
          color: "white",
          border: "none",
          borderRadius: "5px",
        }}
        onClick={() => (window.location.href = "/create")}
      >
        + Create Request
      </button>

      <div className="cards-container">
        {requests.map((req) => (
          <div className="card" key={req._id}>
            <h3>{req.name}</h3>
            <p>🩺 {req.medicalIssue}</p>
            <p>💰 Needed: ₹{req.amountRequired}</p>
            <p>📊 Status: {req.status}</p>

            <button
              onClick={() => {
                setSelectedRequest(req);
                setShowPayment(true);
              }}
            >
              Donate ❤️
            </button>
          </div>
        ))}
      </div>

      {showPayment && (
        <div className="modal">
          <div className="modal-content" style={{ textAlign: "center", padding: "20px", borderRadius: "10px", background: "#fff", boxShadow: "0 0 10px rgba(0,0,0,0.3)"}}>

            <h3>Select Payment Method</h3>

            <button style={{ padding: "10px 15px", background: "#4CAF50", color: "white", border: "none", borderRadius: "5px", gap: "10px" }} onClick={() => handlePayment("UPI")}>UPI </button>
            
            <button style={{ padding: "10px 15px", background: "#4CAF50", color: "white", border: "none", borderRadius: "5px" ,gap: "10px"}} onClick={() => handlePayment("QR")}>QR Code</button>

            <button style={{ padding: "10px 15px", background: "#4CAF50", color: "white", border: "none", borderRadius: "5px", gap: "10px"   }}   onClick={() => handlePayment("Card")}>Card</button>

            <button onClick={() => setShowPayment(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
