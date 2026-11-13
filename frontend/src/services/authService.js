import api from "./api";

const authService = {
  // Register new user
  signup: async (userData) => {
    const response = await api.post("/auth/signup", userData);
    return response.data;
  },

  // Login existing user
  login: async (credentials) => {
    const response = await api.post("/auth/login", credentials);
    return response.data;
  },

  // Get currently logged-in user
  getMe: async () => {
    const response = await api.get("/auth/me");
    return response.data;
  },
};

export default authService;