
const express = require("express");
const router = express.Router();

const {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject,
} = require("./project.controller");

const authMiddleware = require("../../middleware/auth.middleware");
const checkOrganizationMembership = require("../../middleware/organization.middleware");
const authorizeRoles = require("../../middleware/role.middleware");
// Get all projects of an organization
router.get(
  "/organizations/:id/projects",
  authMiddleware,
  checkOrganizationMembership,
  getProjects
);

// Get a specific project
router.get(
  "/organizations/:id/projects/:projectId",
  authMiddleware,
  checkOrganizationMembership,
  getProjectById
);

// Update a project
router.patch(
  "/organizations/:id/projects/:projectId",
  authMiddleware,
  checkOrganizationMembership,
  authorizeRoles("owner", "admin", "manager"),
  updateProject
);

// Create a project inside an organization
router.post(
  "/organizations/:id/projects",
  authMiddleware,
  checkOrganizationMembership,
  createProject
);

// Delete a project
router.delete(
  "/organizations/:id/projects/:projectId",
  authMiddleware,
  checkOrganizationMembership,
  authorizeRoles("owner"),
  deleteProject
);

module.exports = router;
