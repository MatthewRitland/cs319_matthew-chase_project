import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const EditHistory = () => {
  const { id } = useParams();
  const [historicEvent, setHistoricalEvent] = useState(null);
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
      navigate("/history");
      return;
    }
    fetchHistory();
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [message]);

  const fetchHistory = async () => {
    try {
      const res = await fetch(`http://127.0.0.1:8081/api/history/${id}`);
      if (!res.ok) {
        if (res.status === 404) {
          navigate("/404");
          return;
        }
        if (res.status === 500) {
          navigate("/500");
          return;
        }
        const error = await res.json();
        setMessage(error.message);
        return;
      }

      const data = await res.json();
      setHistoricalEvent(data);
    } catch (e) {
      setMessage("Server error");
      navigate("/500");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !historicEvent.title ||
      !historicEvent.description ||
      !historicEvent.year ||
      !historicEvent.image_url
    ) {
      setMessage("Please fill out all fields");
      return;
    }

    const token = localStorage.getItem("token");

    const res = await fetch(`http://127.0.0.1:8081/api/history/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "x-auth": token,
      },
      body: JSON.stringify(historicEvent),
    });

    if (!res.ok) {
      if (res.status === 404) {
        navigate("/404");
        return;
      }
      if (res.status === 500) {
        navigate("/500");
        return;
      }
      const error = await res.json();
      setMessage(error.message);
      return;
    }

    setMessage("Historic Event has been edited!");
    setTimeout(() => {
      navigate("/history");
    }, 1500);
  };

  return (
    <div className="px-6 py-12 flex justify-center bg-slate-100 min-h-screen">
      <div className="bg-white shadow-lg rounded-2xl p-10 max-w-3xl w-full">
        <h1 className="text-4xl font-bold mb-6 text-center">Edit Historic Event</h1>

        {message && (
          <div
            className={`mb-6 p-4 rounded-lg ${
              message === "Historic Event has been edited!"
                ? "text-green-700 bg-green-100"
                : "text-red-700 bg-red-100"
            }`}
          >
            {message}
          </div>
        )}

        {historicEvent && (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="font-semibold">Title</label>
              <input
                type="text"
                value={historicEvent.title}
                onChange={(e) => setHistoricalEvent({ ...historicEvent, title: e.target.value })}
                className="w-full border mt-1 p-2 rounded focus:outline-none focus:border-orange-300 focus:ring-2 focus:ring-orange-300 transition"
              />
            </div>

            <div>
              <label className="font-semibold">Image URL</label>
              <input
                type="text"
                value={historicEvent.image_url}
                onChange={(e) => setHistoricalEvent({ ...historicEvent, image_url: e.target.value })}
                className="w-full border mt-1 p-2 rounded focus:outline-none focus:border-orange-300 focus:ring-2 focus:ring-orange-300 transition"
              />
            </div>

            <div>
              <label className="font-semibold">Description</label>
              <textarea
                value={historicEvent.description}
                onChange={(e) =>
                  setHistoricalEvent({ ...historicEvent, description: e.target.value })
                }
                className="w-full border mt-1 p-2 rounded focus:outline-none focus:border-orange-300 focus:ring-2 focus:ring-orange-300 transition"
              />
            </div>

            <div>
              <label className="font-semibold">Year</label>
              <input
                type="text"
                value={historicEvent.year}
                onChange={(e) => setHistoricalEvent({ ...historicEvent, year: Number(e.target.value) })}
                className="w-full border mt-1 p-2 rounded focus:outline-none focus:border-orange-300 focus:ring-2 focus:ring-orange-300 transition"
              />
            </div>

            <button
              type="submit"
              className="w-full text-white py-3 rounded-md bg-teal-500 hover:bg-teal-600"
            >
              Save Changes
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default EditHistory;
