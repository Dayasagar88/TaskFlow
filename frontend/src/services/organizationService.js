
import api from "./api";

const organizationService = {
  // Get all organizations of logged-in user
  getOrganizations: async () => {
    const response = await api.get("/organizations");
    return response.data;
  },

  // Create a new organization
  createOrganization: async (organizationData) => {
    const response = await api.post(
      "/organizations",
      organizationData
    );

    return response.data;
  },

  // Get organization by ID
  getOrganizationById: async (organizationId) => {
    const response = await api.get(
      `/organizations/${organizationId}`
    );

    return response.data;
  },
};

export default organizationService;
