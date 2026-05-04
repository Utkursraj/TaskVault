const express = require("express");
const protect = require("../../middleware/auth.middleware");
const authorizeRoles = require("../../middleware/role.middleware");

const {
  getAllUsers,
  getAdminStats
} = require("./user.controller");

const router = express.Router();

router.get("/", protect, authorizeRoles("admin"), getAllUsers);
router.get("/stats", protect, authorizeRoles("admin"), getAdminStats);

module.exports = router;