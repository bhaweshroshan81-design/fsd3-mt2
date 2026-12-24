const express = require("express");
const router = express.Router();
const {
  registerStudent,
  getAllRegistrations,
} = require("../controllers/registration.controller");

router.post("/", registerStudent);
router.get("/", getAllRegistrations);

module.exports = router;
