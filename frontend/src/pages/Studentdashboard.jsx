import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function StudentDashboard() {

  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);
  const [requests, setRequests] = useState([]);

  useEffect(() => {

    const savedTasks =
      JSON.parse(localStorage.getItem("tasks")) || [];

    // SMART SORTING
    const sortedTasks = savedTasks.sort((a, b) => {
      return b.urgencyScore - a.urgencyScore;
    });

    setTasks(sortedTasks);

    // LOAD REQUESTS
    const savedRequests =
      JSON.parse(localStorage.getItem("requests")) || [];

    setRequests(savedRequests);

  }, []);

  // TOGGLE TASK STATUS
  const toggleTaskStatus = (id) => {

    const updatedTasks = tasks.map((task) => {

      if (task.id === id) {

        return {
          ...task,
          completed: !task.completed,
          status: !task.completed
            ? "Completed"
            : "Pending",
        };
      }

      return task;
    });

    localStorage.setItem(
      "tasks",
      JSON.stringify(updatedTasks)
    );

    setTasks(updatedTasks);
  };

  // TASK STATUS
  const getTaskStatus = (task) => {

    if (task.completed) {
      return "Completed";
    }

    const today = new Date();
    const dueDate = new Date(task.deadline);

    if (dueDate < today) {
      return "Overdue";
    }

    return "Pending";
  };

  // RECOVERY SCORE
  const completedCount =
    tasks.filter((task) => task.completed).length;

  const recoveryScore =
    tasks.length > 0
      ? Math.round((completedCount / tasks.length) * 100)
      : 0;

  // CHART DATA
  const priorityData = [
    {
      name: "High",
      value: tasks.filter(
        (task) => task.priority === "High"
      ).length,
    },

    {
      name: "Medium",
      value: tasks.filter(
        (task) => task.priority === "Medium"
      ).length,
    },

    {
      name: "Low",
      value: tasks.filter(
        (task) => task.priority === "Low"
      ).length,
    },
  ];

  const COLORS = ["#ef4444", "#facc15", "#22c55e"];

  const latestRejectedRequest = requests.find(
  (req) => req.status === "Rejected"
);

const latestPenaltyRequest = requests.find(
  (req) => req.status === "Approved with Penalty"
);

  return (

    <div className="min-h-screen bg-gray-100 p-6">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">

        <div>

          <h1 className="text-4xl font-bold">
            Student Dashboard
          </h1>

          <p className="text-gray-500 mt-1">
            Smart Recovery Management System
          </p>

        </div>

        <button
          className="bg-blue-600 hover:bg-blue-700 transition text-white px-5 py-3 rounded-xl shadow"
          onClick={() => navigate("/create-task")}
        >
          + Create Personal Task
        </button>

      </div>
      {/* ALERTS */}

<div className="space-y-4 mb-6">

  {/* REJECTED ALERT */}
  {latestRejectedRequest && (

    <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-xl shadow">

      <p className="font-bold">
        ❌ Request Rejected
      </p>

      <p>
        Your reschedule request for
        <span className="font-semibold">
          {" "} {latestRejectedRequest.title}
        </span>
        {" "}was rejected by teacher.
      </p>

    </div>

  )}

  {/* PENALTY ALERT */}
  {latestPenaltyRequest && (

    <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 rounded-xl shadow">

      <p className="font-bold">
        ⚠ Penalty Applied
      </p>

      <p>
        Your request for
        <span className="font-semibold">
          {" "} {latestPenaltyRequest.title}
        </span>
        {" "}was approved with penalty.
      </p>

    </div>

  )}

</div>

      {/* ANALYTICS */}
      <div className="grid md:grid-cols-4 gap-5 mb-8">

        <div className="bg-white p-5 rounded-2xl shadow">

          <p className="text-gray-500">
            Total Tasks
          </p>

          <h2 className="text-3xl font-bold mt-2">
            {tasks.length}
          </h2>

        </div>

        <div className="bg-white p-5 rounded-2xl shadow">

          <p className="text-gray-500">
            Completed
          </p>

          <h2 className="text-3xl font-bold text-green-500 mt-2">
            {completedCount}
          </h2>

        </div>

        <div className="bg-white p-5 rounded-2xl shadow">

          <p className="text-gray-500">
            Pending
          </p>

          <h2 className="text-3xl font-bold text-yellow-500 mt-2">
            {
              tasks.filter((task) => !task.completed).length
            }
          </h2>

        </div>

        <div className="bg-white p-5 rounded-2xl shadow">

          <p className="text-gray-500">
            Recovery Score
          </p>

          <h2 className="text-3xl font-bold text-blue-600 mt-2">
            {recoveryScore}%
          </h2>

        </div>

      </div>

      {/* CHART SECTION */}
      <div className="bg-white p-6 rounded-2xl shadow mb-8">

        <h2 className="text-2xl font-bold mb-6">
          Task Priority Analytics
        </h2>

        <div className="h-80">

          <ResponsiveContainer width="100%" height="100%">

            <PieChart>

              <Pie
                data={priorityData}
                cx="50%"
                cy="50%"
                outerRadius={100}
                dataKey="value"
                label
              >

                {priorityData.map((entry, index) => (

                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />

                ))}

              </Pie>

              <Tooltip />

            </PieChart>

          </ResponsiveContainer>

        </div>

      </div>

      {/* REQUEST HISTORY */}
      <div className="bg-white p-6 rounded-2xl shadow mb-8">

        <div className="flex justify-between items-center mb-5">

          <h2 className="text-2xl font-bold">
            Recovery Request History
          </h2>

          <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-semibold">
            {requests.length} Requests
          </span>

        </div>

        {requests.length === 0 ? (

          <div className="text-gray-500">
            No recovery requests found
          </div>

        ) : (

          <div className="space-y-4">

            {requests.map((req) => (

              <div
                key={req.id}
                className="border rounded-xl p-4 hover:shadow transition"
              >

                {/* TOP */}
                <div className="flex justify-between items-center mb-2">

                  <h3 className="font-bold text-lg">
                    {req.title}
                  </h3>

                  {/* STATUS */}
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      req.status === "Approved"
                        ? "bg-green-100 text-green-600"
                        : req.status === "Approved with Penalty"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-600"
                    }`}
                  >
                    {req.status}
                  </span>

                </div>

                {/* REASON */}
                <p className="text-gray-600 mb-2">
                  📝 Reason: {req.reason}
                </p>

                {/* DEADLINE */}
                <p className="text-gray-500 text-sm mb-2">
                  📅 Deadline: {req.deadline}
                </p>

                {/* TAGS */}
                <div className="flex gap-3 flex-wrap">

                  {/* RISK */}
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      req.riskLevel === "High"
                        ? "bg-red-100 text-red-600"
                        : req.riskLevel === "Medium"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-green-100 text-green-600"
                    }`}
                  >
                    Risk: {req.riskLevel}
                  </span>

                  {/* DELAY */}
                  <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-semibold">
                    Delay: {req.delayDays} day(s)
                  </span>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

      {/* TASK LIST */}
      <div className="grid md:grid-cols-2 gap-5">

        {tasks.map((task) => {

          const status = getTaskStatus(task);

          return (

            <div
              key={task.id}
              className="bg-white p-5 rounded-2xl shadow hover:shadow-lg transition"
            >

              {/* TOP */}
              <div className="flex justify-between items-center mb-3">

                <h3 className="text-xl font-bold">
                  {task.title}
                </h3>

                {/* PRIORITY */}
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
              <div className="flex gap-3 flex-wrap">

                <button
                  className={`px-4 py-2 rounded-lg text-white transition ${
                    task.completed
                      ? "bg-gray-500 hover:bg-gray-600"
                      : "bg-green-600 hover:bg-green-700"
                  }`}
                  onClick={() => toggleTaskStatus(task.id)}
                >
                  {task.completed
                    ? "Mark Pending"
                    : "Mark Completed"}
                </button>

                <button
                  className="bg-yellow-500 hover:bg-yellow-600 transition text-white px-4 py-2 rounded-lg"
                  onClick={() =>
                    navigate("/reschedule", {
                      state: task,
                    })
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

export default StudentDashboard;