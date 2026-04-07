const Resignation = require("../models/resignation.model");
const { isHoliday } = require("../services/holiday.service");
const Response = require("../models/response.model");

exports.submitResignation = async (req, res) => {
  try {
    const { lwd } = req.body;

    const date = new Date(lwd);

    // ❌ Weekend check
    const day = date.getDay();
    if (day === 0 || day === 6) {
      return res.status(400).json({
        message: "LWD cannot be weekend"
      });
    }

    // ❌ Holiday check
    const holiday = await isHoliday(date);
    if (holiday) {
      return res.status(400).json({
        message: "LWD cannot be a holiday"
      });
    }

    // ✅ Save resignation
    const resignation = await Resignation.create({
      employeeId: req.user.userId,
      lwd: date
    });

    return res.status(200).json({
      data: {
        resignation: {
          _id: resignation._id
        }
      }
    });

  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};


exports.submitResponses = async (req, res) => {
  try {
    const { responses } = req.body;

    // ✅ Check if resignation is approved
    const resignation = await Resignation.findOne({
      employeeId: req.user.userId,
      status: "approved"
    });

    if (!resignation) {
      return res.status(400).json({
        message: "Resignation not approved yet"
      });
    }

    // ✅ Save responses
    await Response.create({
      employeeId: req.user.userId,
      responses
    });

    return res.status(200).json({
      message: "Responses submitted successfully"
    });

  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};