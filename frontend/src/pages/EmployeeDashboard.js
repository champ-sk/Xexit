import { useState } from "react";
import API from "../services/api";

export default function EmployeeDashboard() {
  const [lwd, setLwd] = useState("");

  const submitResignation = async () => {
    try {
      const res = await API.post("/user/resign", { lwd });
      alert("Resignation submitted: " + res.data.data.resignation._id);
    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-xl mb-4">Employee Dashboard</h2>

      <input
        type="date"
        className="border p-2 mr-3"
        onChange={(e) => setLwd(e.target.value)}
      />

      <button
        className="bg-green-500 text-white p-2"
        onClick={submitResignation}
      >
        Submit Resignation
      </button>
    </div>
  );
}