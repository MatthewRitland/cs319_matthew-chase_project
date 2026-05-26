import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }
    if (user.role !== "admin") {
      navigate("/dashboard");
      return;
    }

    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    const token = localStorage.getItem("token");
    try {
      const res = await fetch("http://127.0.0.1:8081/api/users", {
        headers: { "x-auth": token },
      });

      if (!res.ok) {
        if (res.status === 500) {
          navigate("/500");
          return;
        }
        const error = await res.json();
        setMessage(error.message);
        return;
      }

      const data = await res.json();
      setUsers(data);
    } catch (err) {
      console.error(err);
      setMessage("Server error");
      navigate("/500");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this account?"))
      return;

    const token = localStorage.getItem("token");
    try {
      const res = await fetch(`http://127.0.0.1:8081/api/users/${id}`, {
        method: "DELETE",
        headers: { "x-auth": token },
      });

      if (!res.ok) {
        const error = await res.json();
        setMessage(error.message || "Failed to delete user.");
        return;
      }

      setUsers(users.filter((u) => u.id !== id));
    } catch (err) {
      console.error(err);
      setMessage("Server error");
    }
  };

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="bg-slate-100 min-h-screen pb-20">
      <div className="w-full bg-[#243B5A] text-white py-12 px-6 mb-16">
        <h1 className="text-5xl font-bold text-center my-8">Admin Dashboard</h1>

        <p className="text-center mb-10 text-lg max-w-3xl mx-auto">
          View, edit, or delete user accounts for{" "}
          <span className="text-[#F9E9A8]">The Coding Compendium</span>.
        </p>

        <div className="flex justify-center mb-10">
          <input
            type="text"
            placeholder="Search users by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full max-w-md px-4 py-2 rounded-xl border border-gray-300 
              shadow-sm focus:outline-none focus:ring-2 focus:ring-violet-400 
              focus:border-violet-400 transition"
          />
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6">
        {message && (
          <div className="mb-6 p-4 bg-red-100 text-red-700 rounded-lg">
            {message}
          </div>
        )}

        <div className="space-y-6">
          {filteredUsers.map((user) => (
            <div
              key={user.id}
              className="bg-white rounded-2xl shadow-sm border border-gray-200 
                p-6 transition-all hover:shadow-lg hover:-translate-y-1"
            >
              <div className="flex justify-between items-center mb-3">
                <h2 className="text-2xl font-semibold">{user.name}</h2>

                <span
                  className="px-3 py-1 text-xs font-semibold rounded-full shadow-sm 
                  bg-violet-100 text-violet-700"
                >
                  {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                </span>
              </div>

              <p className="text-slate-700 mb-3">
                <strong>Email:</strong> {user.email}
              </p>

              <div className="flex justify-between text-sm text-slate-600">
                <button
                  onClick={() => navigate(`/admin/users/${user.id}`)}
                  className="px-4 py-2 bg-orange-100 text-orange-700 rounded-lg 
                    hover:bg-orange-200 transition font-semibold"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(user.id)}
                  className="px-4 py-2 bg-red-100 text-red-600 rounded-lg 
                    hover:bg-red-200 transition font-semibold"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}

          {filteredUsers.length === 0 && message === "" && (
            <p className="text-center text-slate-600 italic">No users found.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
