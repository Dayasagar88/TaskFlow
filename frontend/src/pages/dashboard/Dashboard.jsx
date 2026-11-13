
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../../store/authSlice";

function Dashboard() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const user = useSelector((state) => state.auth.user);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="flex items-center justify-between bg-teal-900 px-8 py-5 text-white">
        <div>
          <h1 className="text-2xl font-bold">TaskFlow</h1>
          <p className="mt-1 text-sm text-teal-100">
            Your workspace, all in one place.
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-teal-900 transition hover:bg-teal-50"
        >
          Logout
        </button>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12">
        <h2 className="text-3xl font-bold text-slate-900">
          Welcome, {user?.name || "User"}!
        </h2>

        <p className="mt-3 text-slate-600">
          You are successfully logged in to TaskFlow.
        </p>
      </main>
    </div>
  );
}

export default Dashboard;
