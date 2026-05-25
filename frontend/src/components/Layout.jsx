import { useNavigate, Outlet } from "react-router-dom";

function Layout({ setRole }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("role");
    setRole(null);
    navigate("/");
  };

  return (
    <div>
      <div className="bg-gray-800 text-white p-4 flex justify-between">
      <h1 className="font-bold cursor-pointer" onClick={() => navigate("/dashboard")}>SDRS </h1>

        <div className="space-x-4">
          <button onClick={() => navigate("/dashboard")}>Dashboard</button>
          <button onClick={() => navigate("/create-task")}>Create Task</button>
          <button
            onClick={handleLogout}
            className="bg-red-500 px-3 py-1 rounded"
          >
            Logout
          </button>
        </div>
      </div>

      <div className="p-4">
        <Outlet />
      </div>
    </div>
  );
}

export default Layout;
