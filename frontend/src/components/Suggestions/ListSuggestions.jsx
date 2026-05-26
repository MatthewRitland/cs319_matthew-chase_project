import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const ListSuggestions = () => {
  const [suggestions, setSuggestions] = useState([]);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const isLoggedIn = localStorage.getItem("user") !== null;
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!isLoggedIn) {
      navigate("/login");
      return;
    }
    if (user.role !== "admin") {
      navigate("/suggestions");
      return;
    }

    fetchSuggestions();
  }, []);

  const fetchSuggestions = async () => {
    const token = localStorage.getItem("token");
    try {
      const res = await fetch("http://127.0.0.1:8081/api/suggestions", {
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
      setSuggestions(data);
    } catch {
      setMessage("Server error");
      navigate("/500");
    }
  };

  const getColor = (type) => {
    if (type === "language") return "text-violet-700 bg-violet-100";
    if (type === "tool") return "text-orange-700 bg-orange-100";
    return "text-teal-700 bg-teal-100";
  };

  return (
    <div className="bg-slate-100 min-h-screen pb-20">
      <div className="w-full bg-[#243B5A] text-white py-12 px-6 mb-16">
        <h1 className="text-5xl font-bold text-center my-8">
          Pending Suggestions List
        </h1>

        <p className="text-center mb-10 text-lg max-w-3xl mx-auto">
          View all submitted suggestions for{" "}
          <span className="text-[#F9E9A8]">The Coding Compendium</span>.
        </p>
      </div>

      <div className="max-w-5xl mx-auto px-6">
        {message && (
          <div className="mb-6 p-4 bg-red-100 text-red-700 rounded-lg">
            {message}
          </div>
        )}

        <div className="space-y-6">
          {suggestions.map((s) => (
            <div
              key={s.id}
              onClick={() => navigate("/suggestions/" + s.id)}
              className="cursor-pointer bg-white rounded-2xl shadow-sm border border-gray-200 
                         p-6 transition-all hover:shadow-lg hover:-translate-y-1"
            >
              <div className="flex justify-between items-center mb-3">
                <h2 className="text-2xl font-semibold">{s.suggestion.name}</h2>

                <div>
                  <span
                    className={`px-3 py-1 text-xs font-semibold rounded-full shadow-sm ${getColor(
                      s.type,
                    )}`}
                  >
                    {s.type.charAt(0).toUpperCase() + s.type.slice(1)}
                  </span>
                  {s.target_id && (
                    <span className="ml-2 px-3 py-1 text-xs font-semibold rounded-full shadow-sm text-teal-700 bg-teal-100">
                      Modification
                    </span>
                  )}
                </div>
              </div>

              <p className="text-slate-700 mb-3 line-clamp-2">
                {s.suggestion.description
                  ? s.suggestion.description
                  : "No description provided."}
              </p>

              <div className="flex justify-between text-sm text-slate-600">
                <span>
                  Suggested by:{" "}
                  {s.suggested_by
                    ? s.suggested_by_name + ", uid=" + s.suggested_by
                    : "Unknown"}
                </span>
                <span>Status: {s.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ListSuggestions;
