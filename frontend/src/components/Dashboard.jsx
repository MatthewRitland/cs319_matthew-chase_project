import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [favorites, setFavorites] = useState([]);
  const [filterType, setFilterType] = useState("all");
  const [editingId, setEditingId] = useState(null);
  const [editNote, setEditNote] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user ? JSON.parse(localStorage.getItem("user")).id : null;
  const userName = user ? JSON.parse(localStorage.getItem("user")).name : null;
  const userRole = user ? JSON.parse(localStorage.getItem("user")).role : null;

  useEffect(() => {
    const fetchFavorites = async () => {
      const token = localStorage.getItem("token");

      if (!token || !user) {
        navigate("/login");
        return;
      }

      try {
        const res = await fetch(
          `http://127.0.0.1:8081/api/favorites/${userId}`,
          {
            headers: {
              "x-auth": token,
            },
          },
        );

        if (res.ok) {
          const data = await res.json();
          setFavorites(data);
        } else {
          setMessage("Failed to load favorites.");
        }
      } catch (err) {
        console.error("Error fetching favorites:", err);
        setMessage("Server error occurred.");
      }
    };

    fetchFavorites();
  }, [navigate]);

  const handleDelete = async (id) => {
    const token = localStorage.getItem("token");
    try {
      const res = await fetch(`http://127.0.0.1:8081/api/favorites/${id}`, {
        method: "DELETE",
        headers: {
          "x-auth": token,
        },
      });

      if (res.ok) {
        setFavorites(favorites.filter((fav) => fav.id !== id));
      } else {
        setMessage("Failed to delete favorite.");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSaveEdit = async (id) => {
    const token = localStorage.getItem("token");
    try {
      const res = await fetch(`http://127.0.0.1:8081/api/favorites/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "x-auth": token,
        },
        body: JSON.stringify({ note: editNote }),
      });

      if (res.ok) {
        setFavorites(
          favorites.map((fav) =>
            fav.id === id ? { ...fav, note: editNote } : fav,
          ),
        );
        setEditingId(null);
      } else {
        setMessage("Failed to update memo.");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const filteredFavorites =
    filterType === "all"
      ? favorites
      : favorites.filter((fav) => fav.entity_type === filterType);

  return (
    <div className="min-h-screen flex flex-col bg-[url('/public/bg1.jpg')] bg-cover bg-center bg-fixed">
      <div className="w-full bg-[#243B5A] text-white py-12 px-6 relative">
        {userRole && userRole === "admin" && (
          <button
            onClick={() => navigate("/dashboard/admin")}
            className="absolute top-5 left-5 bg-violet-500 font-semibold px-4 py-2 rounded-lg shadow hover:bg-violet-600"
          >
            Enter Admin Dashboard
          </button>
        )}
        <button
          onClick={() => navigate("/settings")}
          className="absolute top-5 right-5 hover:opacity-80 transition"
        >
          <img src="/cog.png" alt="Settings Icon" className="w-12 h-12" />
        </button>

        <h1 className="text-5xl font-bold text-center my-8">
          Hello, {userName}!
        </h1>

        <p className="text-center mb-10 mx-60 text-lg">
          Welcome to your{" "}
          <span className="text-[#F9E9A8]">
            <strong>Personal Dashboard</strong>
          </span>
          . Use the{" "}
          <span className="text-[#F9E9A8]">
            <strong>
              <em>filters</em>
            </strong>
          </span>{" "}
          below to sort through your saved languages, tools, history events, and
          forum comments. Don't forget to leave yourself
          <span className="text-[#F9E9A8]">
            <strong>
              <em> memos</em>
            </strong>
          </span>{" "}
          so you remember why you saved them!
        </p>

        {/* filter buttons */}
        <div className="flex justify-center gap-4 flex-wrap mt-6">
          {["all", "language", "tool", "history"].map((type) => (
            <button
              key={type}
              onClick={() => setFilterType(type)}
              className={`px-6 py-2 text-lg font-semibold rounded-xl shadow-sm transition active:scale-95 cursor-pointer hover:scale-105 capitalize
                ${
                  filterType === type
                    ? "bg-[#F59E0B] text-[#243B5A]"
                    : "bg-violet-100 text-violet-600 hover:bg-violet-200"
                }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 px-16 py-20 bg-slate-100 flex flex-col items-center">
        {message && (
          <strong className="block mb-6 text-center text-xl text-red-500">
            {message}
          </strong>
        )}

        <div className="w-full bg-[#243B5d]/85 rounded-2xl p-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
          {filteredFavorites.length === 0 ? (
            <div className="col-span-full text-center text-white text-xl py-10">
              No favorites found in this category. Go explore the compendium!
            </div>
          ) : (
            filteredFavorites.map((fav) => (
              <div
                key={fav.id}
                className="group bg-white rounded-2xl shadow-sm border border-gray-200 
                    transition-all duration-200 hover:shadow-[0_0_40px_rgba(249,115,22,0.28)]
                    flex flex-col p-4 hover:scale-101"
              >
                <div className="w-full h-full bg-[#F9E9A8]/10 rounded-xl p-6 flex flex-col gap-4">
                  {/* favorite type */}
                  <div className="flex justify-between items-center border-b pb-2">
                    <span className="px-3 py-1 bg-[#243B5A] text-white text-sm font-bold rounded-md capitalize">
                      {fav.entity_type}
                    </span>
                    <span className="text-gray-500 text-sm font-semibold">
                      {fav.entity_name}
                    </span>
                  </div>

                  {/* memo */}
                  <div className="flex-1 flex flex-col">
                    <h3 className="font-bold text-gray-700 mb-2">
                      Personal Memo:
                    </h3>

                    {editingId === fav.id ? (
                      <textarea
                        className="w-full border rounded p-2 text-gray-700 focus:outline-none focus:border-violet-400 focus:ring-1 focus:ring-violet-400"
                        rows="3"
                        value={editNote}
                        onChange={(e) => setEditNote(e.target.value)}
                      />
                    ) : (
                      <p className="text-gray-600 italic whitespace-pre-wrap flex-1">
                        {fav.note ? `"${fav.note}"` : "No memo added yet."}
                      </p>
                    )}
                  </div>

                  {/* edit/delete buttons */}
                  <div className="flex gap-2 mt-4 pt-4 border-t">
                    {editingId === fav.id ? (
                      <button
                        onClick={() => handleSaveEdit(fav.id)}
                        className="flex-1 px-4 py-2 text-sm font-semibold rounded-lg bg-green-100 text-green-700 hover:bg-green-200 transition"
                      >
                        Save
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          setEditingId(fav.id);
                          setEditNote(fav.note || "");
                        }}
                        className="flex-1 px-4 py-2 text-sm font-semibold rounded-lg bg-violet-100 text-violet-600 hover:bg-violet-200 transition"
                      >
                        Edit
                      </button>
                    )}
                    <button
                      onClick={() => handleDelete(fav.id)}
                      className="flex-1 px-4 py-2 text-sm font-semibold rounded-lg bg-red-100 text-red-600 hover:bg-red-200 transition"
                    >
                      Unfavorite
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
