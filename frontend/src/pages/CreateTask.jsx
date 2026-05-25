import { useState } from "react";
import { useNavigate } from "react-router-dom";

function CreateTask() {
  const [title, setTitle] = useState("");
  const [deadline, setDeadline] = useState("");
  const [priority, setPriority] = useState("Low");

  const navigate = useNavigate();

  // Smart urgency calculator
  const calculateUrgency = (priority, deadline) => {
    const today = new Date();
    const dueDate = new Date(deadline);

    const diffTime = dueDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    let score = 0;

    // Priority weight
    if (priority === "High") score += 60;
    else if (priority === "Medium") score += 40;
    else score += 20;

    // Deadline closeness
    if (diffDays <= 1) score += 40;
    else if (diffDays <= 3) score += 25;
    else if (diffDays <= 7) score += 10;

    return score;
  };

  const handleSubmit = () => {
    if (!title || !deadline) {
      alert("Please fill all fields");
      return;
    }

    const role = localStorage.getItem("role");

    const urgencyScore = calculateUrgency(priority, deadline);

    const newTask = {
      id: crypto.randomUUID(),

      title,
      deadline,
      priority,

      createdBy: role === "teacher" ? "teacher" : "user",

      status: "Pending",

      urgencyScore,

      createdAt: new Date().toISOString(),

      completed: false,
    };

    const oldTasks = JSON.parse(localStorage.getItem("tasks")) || [];

    const updatedTasks = [...oldTasks, newTask];

    localStorage.setItem("tasks", JSON.stringify(updatedTasks));

    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-4">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">

        <h2 className="text-3xl font-bold mb-6 text-center">
          Create Task
        </h2>

        <input
          className="w-full p-3 border rounded-lg mb-4 outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="Task Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="date"
          className="w-full p-3 border rounded-lg mb-4 outline-none focus:ring-2 focus:ring-blue-400"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
        />

        {/* Priority Buttons */}
        <div className="mb-6">
          <p className="font-semibold mb-3">Select Priority</p>

          <div className="flex gap-3">

            <button
              onClick={() => setPriority("Low")}
              className={`flex-1 p-2 rounded-lg border transition ${
                priority === "Low"
                  ? "bg-green-500 text-white"
                  : "bg-white"
              }`}
            >
              🟢 Low
            </button>

            <button
              onClick={() => setPriority("Medium")}
              className={`flex-1 p-2 rounded-lg border transition ${
                priority === "Medium"
                  ? "bg-yellow-400 text-black"
                  : "bg-white"
              }`}
            >
              🟡 Medium
            </button>

            <button
              onClick={() => setPriority("High")}
              className={`flex-1 p-2 rounded-lg border transition ${
                priority === "High"
                  ? "bg-red-500 text-white"
                  : "bg-white"
              }`}
            >
              🔴 High
            </button>

          </div>
        </div>

        <button
          className="w-full bg-blue-600 hover:bg-blue-700 transition text-white p-3 rounded-lg font-semibold"
          onClick={handleSubmit}
        >
          Create Task
        </button>

      </div>
    </div>
  );
}

export default CreateTask;