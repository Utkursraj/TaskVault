const User = require("./user.model");
const Task = require("../tasks/task.model");

exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");

    res.status(200).json({
      success: true,
      count: users.length,
      data: users
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getAdminStats = async (req, res) => {
  try {
    const usersCount = await User.countDocuments();
    const tasksCount = await Task.countDocuments();

    res.status(200).json({
      success: true,
      data: {
        users: usersCount,
        tasks: tasksCount
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};