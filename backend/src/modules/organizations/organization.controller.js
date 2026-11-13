
const pool = require("../../config/db");

const createOrganization = async (req, res) => {
  // Get authenticated user ID from JWT middleware
  const userId = req.user.userId;

  // Get organization name from request body
  const { name } = req.body;

  // Validate organization name
  if (!name || typeof name !== "string" || !name.trim()) {
    return res.status(400).json({
      success: false,
      message: "Organization name is required",
    });
  }

  const organizationName = name.trim();

  if (organizationName.length > 150) {
    return res.status(400).json({
      success: false,
      message: "Organization name cannot exceed 150 characters",
    });
  }

  // Create a URL-friendly slug
  const slug = organizationName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  if (!slug) {
    return res.status(400).json({
      success: false,
      message: "Please enter a valid organization name",
    });
  }

  // Get a database client for transaction
  const client = await pool.connect();

  try {
    // Start transaction
    await client.query("BEGIN");

    // Insert organization
    const organizationResult = await client.query(
      `INSERT INTO organizations (name, slug, created_by)
       VALUES ($1, $2, $3)
       RETURNING id, name, slug, created_by, created_at`,
      [organizationName, slug, userId]
    );

    const organization = organizationResult.rows[0];

    // Add creator as organization owner
    await client.query(
      `INSERT INTO organization_members
       (organization_id, user_id, role)
       VALUES ($1, $2, $3)`,
      [organization.id, userId, "owner"]
    );

    // Commit transaction
    await client.query("COMMIT");

    return res.status(201).json({
      success: true,
      message: "Organization created successfully",
      data: {
        organization,
        role: "owner",
      },
    });

  } catch (error) {
    // Rollback if something fails
    await client.query("ROLLBACK");

    console.error("Create organization error:", error);

    if (error.code === "23505") {
      return res.status(409).json({
        success: false,
        message: "An organization with this slug already exists",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to create organization",
    });

  } finally {
    // Release database connection
    client.release();
  }
};


const getOrganizations = async (req, res) => {
  try {
    const userId = req.user.userId;

    const result = await pool.query(
      `SELECT
          o.id,
          o.name,
          o.slug,
          om.role,
          o.created_at
       FROM organizations o
       JOIN organization_members om
          ON o.id = om.organization_id
       WHERE om.user_id = $1
       ORDER BY o.created_at DESC`,
      [userId]
    );

    return res.status(200).json({
      success: true,
      data: {
        organizations: result.rows,
      },
    });

  } catch (error) {
    console.error("Get organizations error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch organizations",
    });
  }
};


const getOrganizationById = async (req, res) => {
  try {
    const organizationId = req.params.id;

    const result = await pool.query(
      `SELECT id, name, slug, created_by, created_at, updated_at
       FROM organizations
       WHERE id = $1`,
      [organizationId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Organization not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: {
        organization: result.rows[0],
        role: req.organizationMember.role,
      },
    });

  } catch (error) {
    console.error("Get organization error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch organization",
    });
  }
};


const updateOrganization = async (req, res) => {
  try {
    const organizationId = req.params.id;
    const { name } = req.body;

    if (typeof name !== "string" || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Valid organization name is required",
      });
    }

    const organizationName = name.trim();

    if (organizationName.length > 150) {
      return res.status(400).json({
        success: false,
        message: "Organization name cannot exceed 150 characters",
      });
    }

    const slug = organizationName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

    if (!slug) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid organization name",
      });
    }

    const result = await pool.query(
      `UPDATE organizations
       SET name = $1,
           slug = $2,
           updated_at = NOW()
       WHERE id = $3
       RETURNING id, name, slug, created_by, updated_at`,
      [organizationName, slug, organizationId]
    );

    return res.status(200).json({
      success: true,
      message: "Organization updated successfully",
      data: {
        organization: result.rows[0],
      },
    });

  } catch (error) {
    console.error("Update organization error:", error);

    if (error.code === "23505") {
      return res.status(409).json({
        success: false,
        message: "This organization slug is already in use",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to update organization",
    });
  }
};


const deleteOrganization = async (req, res) => {
  try {
    const organizationId = req.params.id;

    const result = await pool.query(
      `DELETE FROM organizations
       WHERE id = $1
       RETURNING id, name`,
      [organizationId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Organization not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Organization deleted successfully",
      data: {
        organization: result.rows[0],
      },
    });

  } catch (error) {
    console.error("Delete organization error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete organization",
    });
  }
};


module.exports = { createOrganization, getOrganizations, getOrganizationById, updateOrganization, deleteOrganization };
