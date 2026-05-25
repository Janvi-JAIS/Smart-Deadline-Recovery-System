import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const [role, setRole] = useState("student");
  const navigate = useNavigate();

  return (
    <div className="flex h-screen">

      {/* LEFT SIDE */}
      <div className="w-1/2 bg-green-100 flex flex-col justify-center items-center p-10">
        <img
          src="https://cdn-icons-png.flaticon.com/512/616/616408.png"
          alt="illustration"
          className="w-64 mb-6"
        />

        <h1 className="text-3xl font-bold mb-2 text-center">
          Create Your Account
        </h1>

        <p className="text-gray-600 text-center">
          Start managing your tasks and deadlines smarter.
        </p>
      </div>

      {/* RIGHT SIDE */}
      <div className="w-1/2 flex justify-center items-center bg-white">

        <div className="w-96">

          <h2 className="text-2xl font-bold mb-2">
            Sign up
          </h2>

          <p className="text-sm mb-4 text-gray-600">
            Already have an account?{" "}
            <span
              className="text-blue-500 cursor-pointer"
              onClick={() => navigate("/")}
            >
              Login
            </span>
          </p>

          {/* ROLE */}
          <div className="flex mb-4">
            <button
              className={`flex-1 p-2 rounded-l ${
                role === "student"
                  ? "bg-green-500 text-white"
                  : "bg-gray-200"
              }`}
              onClick={() => setRole("student")}
            >
              Student
            </button>

            <button
              className={`flex-1 p-2 rounded-r ${
                role === "teacher"
                  ? "bg-green-500 text-white"
                  : "bg-gray-200"
              }`}
              onClick={() => setRole("teacher")}
            >
              Teacher
            </button>
          </div>

          {/* INPUTS */}
          <input
            className="w-full p-3 border rounded mb-3 focus:outline-none focus:ring-2 focus:ring-green-400"
            placeholder="Full Name"
          />

          <input
            className="w-full p-3 border rounded mb-3 focus:outline-none focus:ring-2 focus:ring-green-400"
            placeholder="Email"
          />

          <input
            type="password"
            className="w-full p-3 border rounded mb-3 focus:outline-none focus:ring-2 focus:ring-green-400"
            placeholder="Password"
          />

          <input
            type="password"
            className="w-full p-3 border rounded mb-3 focus:outline-none focus:ring-2 focus:ring-green-400"
            placeholder="Confirm Password"
          />

          {/* BUTTON */}
          <button
            className="w-full bg-green-500 text-white p-3 rounded hover:bg-green-600"
            // onClick={() => navigate("/")}
            onClick={() => {
  localStorage.setItem("role", role);
  navigate("/");
}}
          >
            Create Account
          </button>

        </div>
      </div>
    </div>
  );
}

export default Register;