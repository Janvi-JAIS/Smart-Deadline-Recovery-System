import { useState } from "react";
import { useLocation } from "react-router-dom";

function Reschedule() {

  const location = useLocation();

  const task = location.state;

  const [reason, setReason] = useState("");
  const [result, setResult] = useState("");
  const [delay, setDelay] = useState(0);
  const [riskLevel, setRiskLevel] = useState("");

  const handleCheck = () => {

    if (!reason) {
      alert("Please enter reason");
      return;
    }

    const today = new Date();

    const deadline = new Date(task.deadline);

    const diffTime = today - deadline;

    const diffDays = Math.floor(
      diffTime / (1000 * 60 * 60 * 24)
    );

    setDelay(diffDays);

    let decision = "";
    let risk = "";

    // SMART RECOVERY LOGIC
    if (diffDays <= 2) {

      decision = "Approved";
      risk = "Low";

    } else if (diffDays <= 5) {

      if (task.priority === "High") {

        decision = "Approved";
        risk = "Medium";

      } else {

        decision = "Approved with Penalty";
        risk = "Medium";

      }

    } else {

      if (task.priority === "High") {

        decision = "Approved with Penalty";
        risk = "High";

      } else {

        decision = "Rejected";
        risk = "High";

      }
    }

    setResult(decision);

    setRiskLevel(risk);

    // SAVE REQUEST
    const newRequest = {

      id: crypto.randomUUID(),

      title: task.title,

      reason,

      priority: task.priority,

      deadline: task.deadline,

      createdAt: new Date().toISOString(),

      delayDays: diffDays,

      riskLevel: risk,

      status: "Pending",
    };

    const oldRequests =
      JSON.parse(localStorage.getItem("requests")) || [];

    localStorage.setItem(
      "requests",
      JSON.stringify([...oldRequests, newRequest])
    );
  };

  return (

    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-4">

      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">

        <h2 className="text-3xl font-bold mb-6 text-center">
          Reschedule Request
        </h2>

        {/* TASK INFO */}
        <div className="space-y-2 mb-5">

          <p>
            <b>Task:</b> {task.title}
          </p>

          <p>
            <b>Deadline:</b> {task.deadline}
          </p>

          <p>
            <b>Priority:</b>{" "}

            <span
              className={`font-semibold ${
                task.priority === "High"
                  ? "text-red-500"
                  : task.priority === "Medium"
                  ? "text-yellow-500"
                  : "text-green-500"
              }`}
            >
              {task.priority}
            </span>

          </p>

        </div>

        {/* DELAY */}
        {delay > 0 && (

          <div className="bg-red-100 text-red-600 p-3 rounded-lg mb-4">

            Delay: {delay} day(s)

          </div>

        )}

        {/* REASON */}
        <textarea
          className="w-full p-3 border rounded-lg mb-4 outline-none focus:ring-2 focus:ring-blue-400"
          rows="4"
          placeholder="Enter reason for rescheduling..."
          value={reason}
          onChange={(e) => setReason(e.target.value)}
        />

        {/* BUTTON */}
        <button
          className="w-full bg-blue-600 hover:bg-blue-700 transition text-white p-3 rounded-lg font-semibold"
          onClick={handleCheck}
        >
          Analyze Request
        </button>

        {/* RESULT */}
        {result && (

          <div className="mt-6">

            {/* DECISION */}
            <div
              className={`p-3 text-center font-bold rounded-lg mb-3 ${
                result === "Approved"
                  ? "bg-green-500 text-white"
                  : result === "Approved with Penalty"
                  ? "bg-yellow-400 text-black"
                  : "bg-red-500 text-white"
              }`}
            >
              AI Recommendation: {result}
            </div>

            {/* RISK */}
            <div
              className={`p-3 text-center font-semibold rounded-lg ${
                riskLevel === "High"
                  ? "bg-red-100 text-red-600"
                  : riskLevel === "Medium"
                  ? "bg-yellow-100 text-yellow-700"
                  : "bg-green-100 text-green-600"
              }`}
            >
              Risk Level: {riskLevel}
            </div>

          </div>

        )}

      </div>

    </div>
  );
}

export default Reschedule;