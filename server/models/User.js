const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Role",
    },

    status: {
      type: String,
      enum: ["active", "suspended"],
      default: "active",
    },
    isDeleted: {
      type: Boolean,
      default: false,
    }

  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
