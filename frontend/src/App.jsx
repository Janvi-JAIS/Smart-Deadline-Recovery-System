import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import { useState } from "react";

import Layout from "./components/Layout";

import Login from "./pages/Login";
import Register from "./pages/Register";

import StudentDashboard from "./pages/Studentdashboard";
import TeacherDashboard from "./pages/TeacherDashboard";

import CreateTask from "./pages/CreateTask";
import Reschedule from "./pages/Reschedule";

function App() {

  const [role, setRole] = useState(
    localStorage.getItem("role")
  );

  // PROTECTED ROUTE
  const ProtectedRoute = ({ children }) => {

    if (!role) {
      return <Navigate to="/" />;
    }

    return children;
  };

  return (

    <Router>

      <Routes>

        {/* LOGIN */}
        <Route
          path="/"
          element={
            role
              ? <Navigate to="/dashboard" />
              : <Login setRole={setRole} />
          }
        />

        {/* REGISTER */}
        <Route
          path="/register"
          element={<Register />}
        />

        {/* PROTECTED LAYOUT */}
        <Route
          element={
            <ProtectedRoute>
              <Layout setRole={setRole} />
            </ProtectedRoute>
          }
        >

          {/* DASHBOARD */}
          <Route
            path="/dashboard"
            element={
              role === "teacher"
                ? <TeacherDashboard />
                : <StudentDashboard />
            }
          />

          {/* CREATE TASK */}
          <Route
            path="/create-task"
            element={<CreateTask />}
          />

          {/* RESCHEDULE */}
          <Route
            path="/reschedule"
            element={<Reschedule />}
          />

        </Route>

      </Routes>

    </Router>

  );
}

export default App;