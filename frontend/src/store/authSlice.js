import { createSlice } from "@reduxjs/toolkit";

const getStoredToken = () => {
  return (
    localStorage.getItem("taskflow_token") ||
    sessionStorage.getItem("taskflow_token")
  );
};

const initialState = {
  user: null,
  token: getStoredToken(),
  isAuthenticated: Boolean(getStoredToken()),
  isLoading: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {
    setUser: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = true;
    },

    setCredentials: (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;
    },

    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;

      localStorage.removeItem("taskflow_token");
      sessionStorage.removeItem("taskflow_token");
    },

    setLoading: (state, action) => {
      state.isLoading = action.payload;
    },
  },
});

export const { setUser, setCredentials, logout, setLoading } = authSlice.actions;

export default authSlice.reducer;
