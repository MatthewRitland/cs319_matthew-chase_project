import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
    if (isLoggedIn) {
      navigate("/");
    }
  }, []);

  async function handleSignup(event) {
    event.preventDefault();
    setMessage("");

    if (!name || !email || !password) {
      setMessage("All fields are required");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setMessage("Please enter a valid email address.");
      return;
    }

    if (password.length < 8 || password.includes(" ")) {
      setMessage(
        "Password must be more than 8 characters and not have spaces.",
      );
      return;
    }

    try {
      const res = await fetch("http://127.0.0.1:8081/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name, email: email, password: password }),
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

      setMessage("Account created successfully");
      setName("");
      setEmail("");
      setPassword("");
    } catch (e) {
      setMessage("Server error");
      navigate("/500");
    }
  }

  return (
    <div className="max-w-md mx-auto mt-20 bg-white shadow-lg rounded-xl p-8 border border-gray-200">
      <div className="text-center">
        <h2 className="text-3xl font-semibold text-[#0B1F3A] mb-2 tracking-tight">
          Signup for
        </h2>
        <h2 className="text-3xl font-semibold text-[#F59E0B] mb-8 tracking-tight">
          The Coding Compendium
        </h2>
      </div>

      <form noValidate onSubmit={handleSignup} className="flex flex-col gap-4">
        <div>
          <label className="block text-gray-700 mb-1">Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-[#1FB5A8]"
          />
        </div>

        <div>
          <label className="block text-gray-700 mb-1">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-[#1FB5A8]"
          />
        </div>

        <div>
          <label className="block text-gray-700 mb-1">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-[#1FB5A8]"
          />
        </div>

        <button
          type="submit"
          className="mt-4 bg-violet-500 text-white py-2 rounded-lg font-semibold hover:bg-violet-600"
        >
          Sign Up
        </button>

        {message && (
          <strong
            className={`mt-4 text-center text-base ${
              message === "Account created successfully"
                ? "text-green-400"
                : "text-red-400"
            }`}
          >
            {message}
          </strong>
        )}
      </form>
    </div>
  );
};

export default Signup;
