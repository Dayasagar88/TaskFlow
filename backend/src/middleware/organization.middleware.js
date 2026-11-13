
const pool = require("../config/db");

const checkOrganizationMembership = async (req, res, next) => {
  try {
    const organizationId = req.params.id;
    const userId = req.user.userId;

    const result = await pool.query(
      `SELECT organization_id, user_id, role
       FROM organization_members
       WHERE organization_id = $1
       AND user_id = $2`,
      [organizationId, userId]
    );

    if (result.rows.length === 0) {
      return res.status(403).json({
        success: false,
        message: "You are not a member of this organization",
      });
    }

    // Attach membership information to request
    req.organizationMember = result.rows[0];

    next();

  } catch (error) {
    console.error("Organization membership error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to verify organization membership",
    });
  }
};

module.exports = checkOrganizationMembership;
