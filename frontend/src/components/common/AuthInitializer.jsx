
import { useEffect } from "react";
import { useDispatch } from "react-redux";

import authService from "../../services/authService";
import { setUser, logout, setLoading } from "../../store/authSlice";

function AuthInitializer({ children }) {
  const dispatch = useDispatch();

  useEffect(() => {
    const restoreAuth = async () => {
      const token =
        localStorage.getItem("taskflow_token") ||
        sessionStorage.getItem("taskflow_token");

      if (!token) {
        return;
      }

      dispatch(setLoading(true));

      try {
        const response = await authService.getMe();

        if (!response.success || !response.data?.user) {
          throw new Error("Unable to restore authentication.");
        }

        dispatch(setUser(response.data.user));
      } catch (error) {
        console.error("Authentication restoration failed:", error);
        dispatch(logout());
      } finally {
        dispatch(setLoading(false));
      }
    };

    restoreAuth();
  }, [dispatch]);

  return children;
}

export default AuthInitializer;
