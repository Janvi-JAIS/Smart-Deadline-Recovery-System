import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function Dashboard() {
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];

    // SMART SORTING
    const sortedTasks = savedTasks.sort((a, b) => {
      // Higher urgency first
      return b.urgencyScore - a.urgencyScore;
    });

    setTasks(sortedTasks);
  }, []);

  // COUNTS
  const completedTasks = tasks.filter(task => task.completed).length;

  const pendingTasks = tasks.filter(task => !task.completed).length;

  const overdueTasks = tasks.filter(task => {
    return (
      new Date(task.deadline) < new Date() &&
      !task.completed
    );
  }).length;

  // STATUS CHECK
  const getTaskStatus = (deadline, completed) => {
    if (completed) return "Completed";

    const today = new Date();
    const dueDate = new Date(deadline);

    if (dueDate < today) return "Overdue";

    return "Pending";
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">

        <h1 className="text-4xl font-bold">
          Smart Dashboard
        </h1>

        <button
          className="bg-blue-600 hover:bg-blue-700 transition text-white px-5 py-3 rounded-xl shadow"
          onClick={() => navigate("/create-task")}
        >
          + Create Task
        </button>

      </div>

      {/* SUMMARY CARDS */}
      <div className="grid md:grid-cols-4 gap-5 mb-8">

        <div className="bg-white p-5 rounded-2xl shadow">
          <p className="text-gray-500">Total Tasks</p>
          <h2 className="text-3xl font-bold mt-2">
            {tasks.length}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow">
          <p className="text-gray-500">Pending</p>
          <h2 className="text-3xl font-bold text-yellow-500 mt-2">
            {pendingTasks}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow">
          <p className="text-gray-500">Completed</p>
          <h2 className="text-3xl font-bold text-green-500 mt-2">
            {completedTasks}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow">
          <p className="text-gray-500">Overdue</p>
          <h2 className="text-3xl font-bold text-red-500 mt-2">
            {overdueTasks}
          </h2>
        </div>

      </div>

      {/* TASK LIST */}
      <div className="grid md:grid-cols-2 gap-5">

        {tasks.map((task) => {

          const status = getTaskStatus(
            task.deadline,
            task.completed
          );

          return (
            <div
              key={task.id}
              className="bg-white p-5 rounded-2xl shadow hover:shadow-lg transition"
            >

              {/* TITLE */}
              <div className="flex justify-between items-center mb-3">

                <h3 className="font-bold text-xl">
                  {task.title}
                </h3>

                {/* PRIORITY BADGE */}
                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    task.priority === "High"
                      ? "bg-red-100 text-red-600"
                      : task.priority === "Medium"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-green-100 text-green-600"
                  }`}
                >
                  {task.priority}
                </span>

              </div>

              {/* DEADLINE */}
              <p className="text-gray-500 mb-2">
                📅 Deadline: {task.deadline}
              </p>

              {/* TYPE */}
              <p className="text-gray-500 mb-2">
                👤 Type:{" "}
                {task.createdBy === "user"
                  ? "Personal"
                  : "Assigned"}
              </p>

              {/* URGENCY */}
              <p className="font-semibold mb-3">
                ⚡ Urgency Score: {task.urgencyScore}
              </p>

              {/* STATUS */}
              <div className="mb-4">

                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    status === "Overdue"
                      ? "bg-red-500 text-white"
                      : status === "Completed"
                      ? "bg-green-500 text-white"
                      : "bg-yellow-400 text-black"
                  }`}
                >
                  {status}
                </span>

              </div>

              {/* BUTTONS */}
              <div className="flex gap-3">

                <button
                  className="bg-yellow-500 hover:bg-yellow-600 transition text-white px-4 py-2 rounded-lg"
                  onClick={() =>
                    navigate("/reschedule", { state: task })
                  }
                >
                  Reschedule
                </button>

              </div>

            </div>
          );
        })}

      </div>

    </div>
  );
}

export default Dashboard;