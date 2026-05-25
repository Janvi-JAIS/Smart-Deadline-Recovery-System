import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login({ setRole }) {
  const [role, setUserRole] = useState("student");
  const navigate = useNavigate();

  return (
    <div className="flex h-screen">

      {/* LEFT SIDE (IMAGE + INFO) */}
      <div className="w-1/2 bg-yellow-100 flex flex-col justify-center items-center p-10">

        <img
          src="https://cdn-icons-png.flaticon.com/512/3209/3209265.png"
          alt="illustration"
          className="w-72 mb-6"
        />

        <h1 className="text-3xl font-bold mb-2 text-center">
          Smart Deadline System
        </h1>

        <p className="text-gray-600 text-center">
          Manage tasks and recover missed deadlines smartly.
        </p>

      </div>

      {/* RIGHT SIDE (FORM) */}
      <div className="w-1/2 flex justify-center items-center bg-white">

        <div className="w-96">

          <h2 className="text-2xl font-bold mb-2">
            Login to your account
          </h2>

          <p className="text-sm mb-4 text-gray-600">
            Don’t have an account?{" "}
            <span
              className="text-blue-500 cursor-pointer"
              onClick={() => navigate("/register")}
            >
              Sign up
            </span>
          </p>

          {/* ROLE SELECT */}
          <div className="flex mb-4">
            <button
              className={`flex-1 p-2 rounded-l ${
                role === "student"
                  ? "bg-blue-500 text-white"
                  : "bg-gray-200"
              }`}
              onClick={() => setUserRole("student")}
            >
              Student
            </button>

            <button
              className={`flex-1 p-2 rounded-r ${
                role === "teacher"
                  ? "bg-blue-500 text-white"
                  : "bg-gray-200"
              }`}
              onClick={() => setUserRole("teacher")}
            >
              Teacher
            </button>
          </div>

          {/* INPUTS */}
          <input
            className="w-full p-3 border rounded mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Email"
          />

          <input
            type="password"
            className="w-full p-3 border rounded mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Password"
          />

          {/* BUTTON */}
          <button
            className="w-full bg-black text-white p-3 rounded hover:bg-gray-800"
            onClick={() => {
              localStorage.setItem("role", role);
              setRole(role);
              navigate("/dashboard");
            }}
          >
            Login as {role}
          </button>

        </div>
      </div>
    </div>
  );
}

export default Login;