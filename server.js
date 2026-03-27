const express = require("express");
const mongoose = require("mongoose");
const requestRoutes = require("./routes/requestRoutes");
const authRoutes = require("./routes/authRoutes");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/requests", requestRoutes);
app.use("/api/auth", authRoutes);

app.get("/", (req, res) =>{
    res.send("Backend is running");
});

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI).then(()=>{
    console.log("MongoDB Conntected");
    app.listen(PORT, () =>{
        console.log(`Server running on port ${PORT}`);
    });
})
.catch(err => console.log(err));

