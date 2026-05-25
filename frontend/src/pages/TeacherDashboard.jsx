import { useEffect, useState } from "react";

function TeacherDashboard() {

  const [tasks, setTasks] = useState([]);
  const [requests, setRequests] = useState([]);

  useEffect(() => {

    const allTasks =
      JSON.parse(localStorage.getItem("tasks")) || [];

    // ONLY TEACHER TASKS
    const teacherTasks = allTasks.filter(
      (task) => task.createdBy === "teacher"
    );

    // SMART SORTING
    teacherTasks.sort(
      (a, b) => b.urgencyScore - a.urgencyScore
    );

    setTasks(teacherTasks);

    const savedRequests =
      JSON.parse(localStorage.getItem("requests")) || [];

    setRequests(savedRequests);

  }, []);

  // APPROVE REQUEST
  const approveRequest = (index) => {

    const updatedRequests = requests.filter(
      (_, i) => i !== index
    );

    localStorage.setItem(
      "requests",
      JSON.stringify(updatedRequests)
    );

    setRequests(updatedRequests);

    alert("Request Approved");
  };

  // REJECT REQUEST
  const rejectRequest = (index) => {

    const updatedRequests = requests.filter(
      (_, i) => i !== index
    );

    localStorage.setItem(
      "requests",
      JSON.stringify(updatedRequests)
    );

    setRequests(updatedRequests);

    alert("Request Rejected");
  };

  // ANALYTICS
  const completedTasks =
    tasks.filter((task) => task.completed).length;

  const overdueTasks =
    tasks.filter((task) => {

      return (
        new Date(task.deadline) < new Date() &&
        !task.completed
      );

    }).length;

  return (

    <div className="min-h-screen bg-gray-100 p-6">

      {/* HEADER */}
      <div className="mb-8">

        <h1 className="text-4xl font-bold">
          Teacher Dashboard
        </h1>

        <p className="text-gray-500 mt-1">
          Smart Monitoring & Recovery System
        </p>

      </div>

      {/* ANALYTICS */}
      <div className="grid md:grid-cols-4 gap-5 mb-8">

        <div className="bg-white p-5 rounded-2xl shadow">

          <p className="text-gray-500">
            Assigned Tasks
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
            {completedTasks}
          </h2>

        </div>

        <div className="bg-white p-5 rounded-2xl shadow">

          <p className="text-gray-500">
            Overdue
          </p>

          <h2 className="text-3xl font-bold text-red-500 mt-2">
            {overdueTasks}
          </h2>

        </div>

        <div className="bg-white p-5 rounded-2xl shadow">

          <p className="text-gray-500">
            Reschedule Requests
          </p>

          <h2 className="text-3xl font-bold text-blue-500 mt-2">
            {requests.length}
          </h2>

        </div>

      </div>

      {/* TASKS */}
      <h2 className="text-2xl font-bold mb-4">
        Assigned Tasks
      </h2>

      {tasks.length === 0 ? (

        <div className="bg-white p-5 rounded-2xl shadow">
          No assigned tasks
        </div>

      ) : (

        <div className="grid md:grid-cols-2 gap-5 mb-10">

          {tasks.map((task) => {

            const overdue =
              new Date(task.deadline) < new Date() &&
              !task.completed;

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

                {/* DETAILS */}
                <p className="text-gray-500 mb-2">
                  📅 Deadline: {task.deadline}
                </p>

                <p className="text-gray-500 mb-2">
                  ⚡ Urgency Score: {task.urgencyScore}
                </p>

                {/* STATUS */}
                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    overdue
                      ? "bg-red-500 text-white"
                      : task.completed
                      ? "bg-green-500 text-white"
                      : "bg-yellow-400 text-black"
                  }`}
                >
                  {overdue
                    ? "Overdue"
                    : task.completed
                    ? "Completed"
                    : "Pending"}
                </span>

              </div>

            );
          })}

        </div>

      )}

      {/* REQUESTS */}
      <h2 className="text-2xl font-bold mb-4">
        Reschedule Requests
      </h2>

      {requests.length === 0 ? (

        <div className="bg-white p-5 rounded-2xl shadow">
          No reschedule requests
        </div>

      ) : (

        <div className="grid md:grid-cols-2 gap-5">

          {requests.map((req, index) => (

            <div
              key={index}
              className="bg-white p-5 rounded-2xl shadow"
            >

              <h3 className="text-xl font-bold mb-2">
                {req.title}
              </h3>

              <p className="text-gray-600 mb-4">
                Reason: {req.reason}
              </p>

              <div className="flex gap-3">

                <button
                  className="bg-green-600 hover:bg-green-700 transition text-white px-4 py-2 rounded-lg"
                  onClick={() => approveRequest(index)}
                >
                  Approve
                </button>

                <button
                  className="bg-red-600 hover:bg-red-700 transition text-white px-4 py-2 rounded-lg"
                  onClick={() => rejectRequest(index)}
                >
                  Reject
                </button>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default TeacherDashboard;