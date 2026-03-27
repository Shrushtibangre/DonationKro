const Request = require('../models/Request');

// Create a new request
exports.createRequest = async (req, res)=>{
    try{
        const request = await Request.create({
            ...req.body,
            userId: req.user.id
        });
        res.json(request);
    }
    catch (err){
        res.status(500).json(err);
    }
};

// Get all requests for the logged-in user
exports.getRequests = async (req, res)=>{
    try{
        const requests = await Request.find();
        res.json(requests);
    }catch(err){
        res.status(500).json(err);
    }
};

//update a request
exports.updateStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!status) {
      return res.status(400).json("Status is required");
    }

    const request = await Request.findById(req.params.id);

    if (!request) {
      return res.status(404).json("Request not found");
    }

    request.status = status;
    await request.save();

    res.json(request);

  } catch (err) {
    console.log("ERROR:", err); // 👈 IMPORTANT
    res.status(500).json({ error: err.message });
  }
};