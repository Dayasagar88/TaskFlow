
const pool = require("../../config/db");

// CREATE PROJECT
const createProject = async (req, res) => {
  try {
    const organizationId = req.params.id;
    const userId = req.user.userId;

    const { name, description } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Project name is required",
      });
    }

    const client = await pool.connect();

    try {
      await client.query("BEGIN");

      const projectResult = await client.query(
        `INSERT INTO projects
         (organization_id, name, description, created_by)
         VALUES ($1, $2, $3, $4)
         RETURNING *`,
        [
          organizationId,
          name.trim(),
          description?.trim() || null,
          userId,
        ]
      );

      const project = projectResult.rows[0];

      // Add project creator as a project member
      await client.query(
        `INSERT INTO project_members (project_id, user_id)
         VALUES ($1, $2)`,
        [project.id, userId]
      );

      await client.query("COMMIT");

      return res.status(201).json({
        success: true,
        message: "Project created successfully",
        data: { project },
      });
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
  } catch (error) {
    console.error("Create project error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to create project",
    });
  }
};

// GET ALL PROJECTS
const getProjects = async (req, res) => {
  try {
    const organizationId = req.params.id;

    const result = await pool.query(
      `SELECT
         p.*,
         COUNT(DISTINCT pm.user_id)::int AS member_count,
         COUNT(DISTINCT t.id)::int AS total_tasks
       FROM projects p
       LEFT JOIN project_members pm ON pm.project_id = p.id
       LEFT JOIN tasks t ON t.project_id = p.id
       WHERE p.organization_id = $1
       GROUP BY p.id
       ORDER BY p.created_at DESC`,
      [organizationId]
    );

    return res.status(200).json({
      success: true,
      data: { projects: result.rows },
    });
  } catch (error) {
    console.error("Get projects error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch projects",
    });
  }
};


// GET PROJECT BY ID
const getProjectById = async (req, res) => {
  try {
    const organizationId = req.params.id;
    const projectId = req.params.projectId;

    const result = await pool.query(
      `SELECT
         p.*,
         COUNT(DISTINCT pm.user_id)::int AS member_count,
         COUNT(DISTINCT t.id)::int AS total_tasks
       FROM projects p
       LEFT JOIN project_members pm
         ON pm.project_id = p.id
       LEFT JOIN tasks t
         ON t.project_id = p.id
       WHERE p.id = $1
         AND p.organization_id = $2
       GROUP BY p.id`,
      [projectId, organizationId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: {
        project: result.rows[0],
      },
    });
  } catch (error) {
    console.error("Get project by ID error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch project",
    });
  }
};

// UPDATE PROJECT
const updateProject = async (req, res) => {
  try {
    const organizationId = req.params.id;
    const projectId = req.params.projectId;

    const { name, description, status } = req.body;

    // Validate project name
    if (name !== undefined && !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Project name cannot be empty",
      });
    }

    // Validate project status
    const allowedStatuses = ["active", "completed", "archived"];

    if (status !== undefined && !allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid project status",
      });
    }

    // Check whether at least one field is provided
    if (
      name === undefined &&
      description === undefined &&
      status === undefined
    ) {
      return res.status(400).json({
        success: false,
        message: "At least one field is required to update",
      });
    }

    const result = await pool.query(
      `UPDATE projects
       SET
         name = COALESCE($1, name),
         description = COALESCE($2, description),
         status = COALESCE($3, status),
         updated_at = CURRENT_TIMESTAMP
       WHERE id = $4
         AND organization_id = $5
       RETURNING *`,
      [
        name === undefined ? null : name.trim(),
        description === undefined
          ? null
          : description?.trim() || null,
        status ?? null,
        projectId,
        organizationId,
      ]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Project updated successfully",
      data: {
        project: result.rows[0],
      },
    });
  } catch (error) {
    console.error("Update project error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update project",
    });
  }
};


const deleteProject = async (req, res) => {
  try {
    const organizationId = req.params.id;
    const projectId = req.params.projectId;

    const result = await pool.query(
      `DELETE FROM projects
       WHERE id = $1
         AND organization_id = $2
       RETURNING *`,
      [projectId, organizationId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Project deleted successfully",
      data: {
        project: result.rows[0],
      },
    });
  } catch (error) {
    console.error("Delete project error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete project",
    });
  }
};




module.exports = {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject,
};