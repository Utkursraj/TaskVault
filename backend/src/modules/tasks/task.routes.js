const express = require("express");
const { body } = require("express-validator");
const protect = require("../../middleware/auth.middleware");

const {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask
} = require("./task.controller");

const router = express.Router();

router.use(protect);

router.route("/")
  .get(getTasks)
  .post(
    [
      body("title").notEmpty().withMessage("Title is required")
    ],
    createTask
  );

router.route("/:id")
  .get(getTaskById)
  .put(updateTask)
  .delete(deleteTask);

module.exports = router;