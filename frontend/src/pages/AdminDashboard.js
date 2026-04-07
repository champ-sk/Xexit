import { useEffect, useState } from "react";
import API from "../services/api";

export default function AdminDashboard() {
  const [data, setData] = useState([]);

  const fetchResignations = async () => {
    const res = await API.get("/admin/resignations");
    setData(res.data.data);
  };

  const handleAction = async (id, approved) => {
    await API.put("/admin/conclude_resignation", {
      resignationId: id,
      approved,
      lwd: "2026-04-20"
    });
    fetchResignations();
  };

  useEffect(() => {
    fetchResignations();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-xl mb-4">Admin Dashboard</h2>

      {data.map((item) => (
        <div key={item._id} className="border p-3 mb-2">
          <p>ID: {item._id}</p>
          <p>Status: {item.status}</p>

          <button
            className="bg-green-500 text-white px-3 py-1 mr-2"
            onClick={() => handleAction(item._id, true)}
          >
            Approve
          </button>

          <button
            className="bg-red-500 text-white px-3 py-1"
            onClick={() => handleAction(item._id, false)}
          >
            Reject
          </button>
        </div>
      ))}
    </div>
  );
}