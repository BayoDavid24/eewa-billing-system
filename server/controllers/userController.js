const bcrypt = require("bcryptjs");
const User = require("../models/User");

// GET all users
exports.getUsers = async (req, res) => {
  const users = await User.find({ isDeleted: false }).select("-password").populate("role");
  res.json(users);
};

// CREATE user (admin creates staff)
exports.createUser = async (req, res) => {
  try {
    const { name, email, role, status } = req.body;

    const password = await bcrypt.hash("123456", 10);

    const user = await User.create({
      name,
      email,
      password,
      role,
      status
    });

    // 🔑 Populate role before returning
    user = await user.populate("role");

    res.status(201).json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

// UPDATE user
exports.updateUser = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    ).populate("role");

    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

// SOFT DELETE
exports.deleteUser = async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  user.isDeleted = true;
  await user.save();

  res.json({ message: "User deleted" });
};
