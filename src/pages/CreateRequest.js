import {useState} from "react";
import axios from "axios";

function CreateRequest(){
    const [data, setData] = useState({
        name: "",
        aadhar: "",
        medicalIssue: "",
        income: "",
        amountRequired: ""
    });

    const handleSubmit = async () =>{
        const token = localStorage.getItem("token");

        await axios.post("http://localhost:5000/api/requests",data,{
            headers: {
                Authorization: token
            }
        });
        alert("Request Submitted Successfully");
    };

    return (
        <div className ="container">
            <h2>Create Request</h2>
            <input placeholder="Name" onChange={(e)=> setData({ ...data, name: e.target.value})} />
            <input placeholder="Aadhar" onChange={(e)=> setData({ ...data, aadhar: e.target.value})} />
            <input placeholder="Medical Issue" onChange={(e)=> setData({ ...data, medicalIssue: e.target.value})} />
            <input placeholder="Income" onChange={(e)=> setData({ ...data, income: e.target.value})} />
            <input placeholder="Amount Required" onChange={(e)=> setData({ ...data, amountRequired: e.target.value})} />
            <button onClick={handleSubmit}>Submit Request</button>
    
        </div>
    );
}

export default CreateRequest;