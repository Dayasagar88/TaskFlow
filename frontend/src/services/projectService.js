
import api from "./api";

const projectService = {
  // Get all projects
  getProjects: async (organizationId) => {
    const response = await api.get(
      `/organizations/${organizationId}/projects`
    );

    return response.data;
  },

  // Get project by ID
  getProjectById: async (organizationId, projectId) => {
    const response = await api.get(
      `/organizations/${organizationId}/projects/${projectId}`
    );

    return response.data;
  },

  // Create project
  createProject: async (organizationId, projectData) => {
    const response = await api.post(
      `/organizations/${organizationId}/projects`,
      projectData
    );

    return response.data;
  },

  // Update project
  updateProject: async (organizationId, projectId, projectData) => {
    const response = await api.patch(
      `/organizations/${organizationId}/projects/${projectId}`,
      projectData
    );

    return response.data;
  },

  // Delete project
  deleteProject: async (organizationId, projectId) => {
    const response = await api.delete(
      `/organizations/${organizationId}/projects/${projectId}`
    );

    return response.data;
  },
};

export default projectService;
