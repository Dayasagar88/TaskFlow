
const pool = require("../../config/db");

// CREATE TASK
const createTask = async (req, res) => {
  try {
    const organizationId = req.params.id;
    const projectId = req.params.projectId;
    const userId = req.user.userId;

    const {
      title,
      description,
      priority,
      assigned_to,
      due_date,
    } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({
        success: false,
        message: "Task title is required",
      });
    }

    const allowedPriorities = ["low", "medium", "high", "urgent"];

    if (priority && !allowedPriorities.includes(priority)) {
      return res.status(400).json({
        success: false,
        message: "Invalid task priority",
      });
    }

    // Verify project belongs to this organization
    const projectResult = await pool.query(
      `SELECT id FROM projects
       WHERE id = $1 AND organization_id = $2`,
      [projectId, organizationId]
    );

    if (projectResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    // Verify assignee is a member of this project
    if (assigned_to) {
      const memberResult = await pool.query(
        `SELECT user_id FROM project_members
         WHERE project_id = $1 AND user_id = $2`,
        [projectId, assigned_to]
      );

      if (memberResult.rows.length === 0) {
        return res.status(400).json({
          success: false,
          message: "Assigned user is not a member of this project",
        });
      }
    }

    const result = await pool.query(
      `INSERT INTO tasks
       (project_id, title, description, priority, assigned_to, created_by, due_date)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING *`,
      [
        projectId,
        title.trim(),
        description?.trim() || null,
        priority || "medium",
        assigned_to || null,
        userId,
        due_date || null,
      ]
    );

    return res.status(201).json({
      success: true,
      message: "Task created successfully",
      data: {
        task: result.rows[0],
      },
    });
  } catch (error) {
    console.error("Create task error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to create task",
    });
  }
};

// GET ALL TASKS OF A PROJECT
const getTasks = async (req, res) => {
  try {
    const organizationId = req.params.id;
    const projectId = req.params.projectId;

    const projectResult = await pool.query(
      `SELECT id FROM projects
       WHERE id = $1 AND organization_id = $2`,
      [projectId, organizationId]
    );

    if (projectResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    const result = await pool.query(
      `SELECT *
       FROM tasks
       WHERE project_id = $1
       ORDER BY position ASC, created_at DESC`,
      [projectId]
    );

    return res.status(200).json({
      success: true,
      data: {
        tasks: result.rows,
      },
    });
  } catch (error) {
    console.error("Get tasks error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch tasks",
    });
  }
};

module.exports = {
  createTask,
  getTasks,
};
