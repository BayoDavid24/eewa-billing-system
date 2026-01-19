const express = require("express");
const Role = require("../models/Role");

const router = express.Router();

router.post("/roles", async (req, res) => {
  await Role.deleteMany();

  const roles = await Role.insertMany([
    {
      name: "Super Admin",
      permissions: {
        manageUsers: true,
        manageRoles: true,
        viewBilling: true,
      },
    },
    {
      name: "Staff",
      permissions: {
        manageUsers: false,
        manageRoles: false,
        viewBilling: true,
      },
    },
    {
      name: "Viewer",
      permissions: {
        manageUsers: false,
        manageRoles: false,
        viewBilling: false,
      },
    },
  ]);

  res.json(roles);
});

module.exports = router;
