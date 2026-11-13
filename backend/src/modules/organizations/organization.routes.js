
const express = require("express");

const authenticateUser = require("../../middleware/auth.middleware");

const checkOrganizationMembership = require(
  "../../middleware/organization.middleware"
);

const authorizeRoles = require("../../middleware/role.middleware");

const {
  createOrganization,
  getOrganizations,
  getOrganizationById,
  updateOrganization,
  deleteOrganization,
} = require("./organization.controller");

const router = express.Router();

// Get all organizations of logged-in user
router.get("/", authenticateUser, getOrganizations);

// Create organization
router.post("/", authenticateUser, createOrganization);

// Get organization details
router.get(
  "/:id",
  authenticateUser,
  checkOrganizationMembership,
  getOrganizationById
);

// Update organization - Owner and Admin
router.patch(
  "/:id",
  authenticateUser,
  checkOrganizationMembership,
  authorizeRoles("owner", "admin"),
  updateOrganization
);

// Delete organization - Owner only
router.delete(
  "/:id",
  authenticateUser,
  checkOrganizationMembership,
  authorizeRoles("owner"),
  deleteOrganization
);

module.exports = router;
