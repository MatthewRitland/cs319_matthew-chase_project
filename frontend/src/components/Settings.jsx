import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Settings = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }
  }, []);

  const [name, setName] = useState(user ? user.name : "");
  const [email, setEmail] = useState(user ? user.email : "");
  const [password, setPassword] = useState("");
  const [oldPassword, setOldPassword] = useState("");
  const [message, setMessage] = useState("");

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

    if (!password && name === user.name && email == user.email) {
      setMessage("Nothing Edited.");
      return;
    }

    if (password && !oldPassword && user.role === "user") {
      setMessage("Please confirm your old password before setting a new one.");
      return;
    }

    if (password && (password.length < 8 || password.includes(" "))) {
      setMessage(
        "Password must be more than 8 characters and not have spaces.",
      );
      return;
    }

    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`http://127.0.0.1:8081/api/users/${user.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "x-auth": token,
        },
        body: JSON.stringify({
          name,
          email,
          password: password ? password : null,
          oldPassword: oldPassword ? oldPassword : null,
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
      localStorage.setItem("user", JSON.stringify(updated));
      setMessage("Account updated successfully!");
      setPassword("");
      setOldPassword("");
    } catch (err) {
      setMessage("Server error occurred.");
      navigate("/500");
    }
  };

  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to permanently delete your account? This action cannot be undone.",
    );

    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`http://127.0.0.1:8081/api/users/${user.id}`, {
        method: "DELETE",
        headers: {
          "x-auth": token,
        },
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

      localStorage.removeItem("user");
      localStorage.removeItem("token");
      navigate("/signup");
    } catch (err) {
      setMessage("Server error occurred.");
      navigate("/500");
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex justify-center py-20 px-6">
      <div className="bg-white shadow-lg rounded-2xl p-10 w-full max-w-2xl border border-gray-200">
        <h1 className="text-4xl font-bold mb-8 text-center">
          Account Settings
        </h1>

        {message && (
          <div
            className={`mb-6 p-4 rounded-lg ${
              message === "Account updated successfully!"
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
          <label className="block text-gray-700 font-semibold mb-2">
            New Password
          </label>
          <input
            type="password"
            placeholder="Leave blank to keep current password"
            className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-violet-400"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {user.role === "user" && password && (
          <div className="mb-6">
            <label className="block text-gray-700 font-semibold mb-2">
              Confirm Old Password
            </label>
            <input
              type="password"
              placeholder="Required only if changing password"
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-violet-400"
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
            />
          </div>
        )}

        <button
          onClick={handleSave}
          className="w-full mt-10 bg-violet-500 text-white py-3 rounded-xl  hover:bg-violet-600"
        >
          Save Changes
        </button>

        <button
          onClick={() => navigate("/dashboard")}
          className="w-full mt-4 bg-gray-400 text-white py-3 rounded-xl hover:bg-gray-500"
        >
          Return to Dashboard
        </button>

        <button
          onClick={handleDelete}
          className="w-full mt-4 bg-red-400 text-white py-3 rounded-xl hover:bg-red-500"
        >
          Delete Account
        </button>
      </div>
    </div>
  );
};

export default Settings;
