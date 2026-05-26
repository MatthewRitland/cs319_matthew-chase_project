import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

const UserEdit = () => {
  const { id } = useParams();

  const [editedUser, setEditedUser] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("user");
  const [password, setPassword] = useState("");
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
    fetchUser();
  }, []);

  const fetchUser = async () => {
    const token = localStorage.getItem("token");
    try {
      const res = await fetch(`http://127.0.0.1:8081/api/users/${id}`, {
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
      setEditedUser(data);
      setName(data.name);
      setEmail(data.email);
      setRole(data.role);
    } catch (err) {
      console.error(err);
      navigate("/500");
    }
  };

  const handleSave = async () => {
    if (!name || !email) {
      setMessage("Please fill out all required fields");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setMessage("Please enter a valid email address.");
      return;
    }

    if (
      !password &&
      name === editedUser.name &&
      email === editedUser.email &&
      role === editedUser.role
    ) {
      setMessage("Nothing Edited.");
      return;
    }

    if (password && (password.length < 8 || password.includes(" "))) {
      setMessage(
        "Password must be more than 8 characters and not have spaces.",
      );
      return;
    }

    const token = localStorage.getItem("token");
    try {
      const res = await fetch(`http://127.0.0.1:8081/api/users/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "x-auth": token,
        },
        body: JSON.stringify({
          name,
          email,
          role,
          password: password ? password : null,
        }),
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

      const updated = await res.json();
      setEditedUser(updated);
      setMessage("User updated successfully!");
      setPassword("");
    } catch (err) {
      setMessage("Server error.");
      navigate("/500");
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex justify-center py-20 px-6">
      <div className="bg-white shadow-lg rounded-2xl p-10 w-full max-w-2xl border border-gray-200">
        <h1 className="text-4xl font-bold mb-8 text-center">
          Edit User Account
        </h1>

        {message && (
          <div
            className={`mb-6 p-4 rounded-lg ${
              message === "User updated successfully!"
                ? "text-green-700 bg-green-100"
                : "text-red-700 bg-red-100"
            }`}
          >
            {message}
          </div>
        )}

        <div className="mb-6">
          <label className="block text-gray-700 font-semibold mb-2">Name</label>
          <input
            type="text"
            className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-violet-400"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="mb-6">
          <label className="block text-gray-700 font-semibold mb-2">
            Email
          </label>
          <input
            type="email"
            className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-violet-400"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="mb-6">
          <label className="block text-gray-700 font-semibold mb-2">Role</label>
          <select
            className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-violet-400"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        <div className="mb-10">
          <label className="block text-gray-700 font-semibold mb-2">
            New Password (optional)
          </label>
          <input
            type="password"
            placeholder="Leave blank to keep current password"
            className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-violet-400"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button
          onClick={handleSave}
          className="w-full bg-violet-500 text-white py-3 rounded-xl hover:bg-violet-600"
        >
          Save Changes
        </button>

        <button
          onClick={() => navigate("/dashboard/admin")}
          className="w-full mt-4 bg-gray-400 text-white py-3 rounded-xl hover:bg-gray-500"
        >
          Return to Admin Dashboard
        </button>
      </div>
    </div>
  );
};

export default UserEdit;
