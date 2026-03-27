const express = require("express");
const router = express.Router();
const auth = require("../middleware/authmiddleware");

const {
    createRequest,
    getRequests,
    updateStatus
} = require("../controllers/requestController");

// Create a new request
router.post("/", auth, createRequest);
// Get all requests for the authenticated user
router.get("/", getRequests);
// Update a status
 router.put("/:id", auth, updateStatus);

 module.exports = router;

