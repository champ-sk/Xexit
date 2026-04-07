const Resignation = require("../models/resignation.model");
const Response = require("../models/response.model");


// 👀 GET all resignations
exports.getAllResignations = async (req, res) => {
  try {
    const resignations = await Resignation.find();

    return res.status(200).json({
      data: resignations
    });

  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};



exports.concludeResignation = async (req, res) => {
  try {
  
   
    const { resignationId, approved, lwd } = req.body;
    

    const resignation = await Resignation.findById(resignationId);

    if (!resignation) {
      return res.status(404).json({ message: "Resignation not found" });
    }

    if (approved) {
      resignation.status = "approved";
      resignation.exitDate = new Date(lwd);
    } else {
      resignation.status = "rejected";
    }

    await resignation.save();

    return res.status(200).json({
      message: "Resignation updated successfully"
    });

  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

exports.getAllResponses = async (req, res) => {
  try {
    const responses = await Response.find();

    return res.status(200).json({
      data: responses
    });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};