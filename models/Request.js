const mongoose = require("mongoose");

const requestSchema =  new mongoose.Schema({
    name: String,
    aadhaar: String,
    medicalIssue: String,
    income: Number,
    amountRequested: Number,

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref:"User"
    },
    amoountRequested: {
        type: Number,
        required: true
    },
    status: {
        type: String,
        enum: ["pending", "approved", "rejected"],
        default: "pending"
    }
}, {timestamps: true});

module.exports = mongoose.model("Request", requestSchema);