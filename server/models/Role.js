const mongoose = require("mongoose");

const roleSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
  },
  permissions: {
    manageUsers: { type: Boolean, default: false },
    viewBilling: { type: Boolean, default: false },
    manageRoles: { type: Boolean, default: false },
  },
});

module.exports = mongoose.model("Role", roleSchema);
