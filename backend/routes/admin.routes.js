const express = require("express");
const router = express.Router();

const { verifyToken, isAdmin } = require("../middleware/auth.middleware");
const { getAllResignations } = require("../controllers/admin.controller");
const { concludeResignation } = require("../controllers/admin.controller");
const { getAllResponses } = require("../controllers/admin.controller");

router.get(
  "/exit_responses",
  verifyToken,
  isAdmin,
  getAllResponses
);

router.get("/resignations", verifyToken, isAdmin, getAllResignations);


router.put(
  "/conclude_resignation",
  verifyToken,
  isAdmin,
  concludeResignation
);

module.exports = router;