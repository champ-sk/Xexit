const express = require("express");
const router = express.Router();

const { verifyToken, isEmployee } = require("../middleware/auth.middleware");
const { submitResignation } = require("../controllers/user.controller");
const { submitResponses } = require("../controllers/user.controller");

router.post("/resign", verifyToken, isEmployee, submitResignation);


router.post(
  "/responses",
  verifyToken,
  isEmployee,
  submitResponses
);

module.exports = router;