import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { addFavorite } from "../../helpers/favoriteHelper";


const ToolDetails = () => {
  const { id } = useParams();
  const [tool, setTool] = useState(null);
  const navigate = useNavigate();

  const isLoggedIn = localStorage.getItem("user") !== null;
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetchTool();
  }, []);

  const fetchTool = async () => {
    try {
      const res = await fetch(`http://127.0.0.1:8081/api/tools/${id}`);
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
        alert(error.message);
        return;
      }

      const data = await res.json();
      setTool(data);
    } catch (e) {
      navigate("/500");
    }
  };

  const handleDelete = async () => {
    try {
      const confirmDelete = window.confirm(
        "Are you sure you want to delete this tool?",
      );
      if (!confirmDelete) return;

      const token = localStorage.getItem("token");
      const res = await fetch("http://127.0.0.1:8081/api/tools/" + tool.id, {
        method: "DELETE",
        headers: {
          "x-auth": token,
        },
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
        alert(error.message);
        return;
      }

      navigate("/tools");
    } catch (e) {
      setMessage("Server error");
      navigate("/500");
    }
  };

  return (
    <div className="px-6 py-12 flex justify-center bg-slate-100 min-h-screen">
      <div className="bg-white shadow-lg rounded-2xl p-10 max-w-4xl w-full border border-gray-100">
        {tool && (
          <>
            <div className="bg-orange-50 rounded-xl p-8 mb-8 flex justify-center">
              <img
                src={tool.logo_url}
                alt={tool.name}
                className="h-50 object-contain"
              />
            </div>

            <div className="flex items-center justify-between mb-6">
              <h1 className="text-5xl font-bold tracking-tight">{tool.name}</h1>

              <span
                className={`px-4 py-1.5 text-sm font-semibold rounded-full
                    ${
                      tool.popularity === "Extreme"
                        ? "bg-green-100 text-green-700"
                        : tool.popularity === "High"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                    }`}
              >
                {tool.popularity} Popularity
              </span>
            </div>

            {tool.description && (
              <p className="text-lg text-slate-700 leading-relaxed mb-10">
                {tool.description}
              </p>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-18">
              <div className="md:col-span-2 space-y-10">
                {tool.languages && tool.languages.length > 0 && (
                  <section>
                    <h2 className="text-2xl font-semibold mb-3">
                      Languages for {tool.name}
                    </h2>
                    <ul className="list-disc pl-6 text-slate-700 space-y-2">
                      {tool.languages.map((lang, index) => (
                        <li key={index}>{lang}</li>
                      ))}
                    </ul>
                  </section>
                )}
                {(!tool.languages || tool.languages.length <= 0) && (
                  <section>
                    <h2 className="text-2xl font-semibold mb-3">
                      Languages for {tool.name}
                    </h2>
                    <ul className="list-disc pl-6 text-slate-700 space-y-2">
                      <li>None Listed</li>
                    </ul>
                  </section>
                )}
                {tool.use_cases && tool.use_cases.length > 0 && (
                  <section>
                    <h2 className="text-2xl font-semibold mb-3">
                      Common Use Cases
                    </h2>
                    <ul className="list-disc pl-6 text-slate-700 space-y-2">
                      {tool.use_cases.map((use, index) => (
                        <li key={index}>{use}</li>
                      ))}
                    </ul>
                  </section>
                )}
                {(!tool.use_cases || tool.use_cases.length <= 0) && (
                  <section>
                    <h2 className="text-2xl font-semibold mb-3">
                      Common Use Cases
                    </h2>
                    <ul className="list-disc pl-6 text-slate-700 space-y-2">
                      <li>None Listed</li>
                    </ul>
                  </section>
                )}
              </div>

              <div className="bg-slate-100 border border-gray-200 rounded-xl p-6 shadow-sm">
                <h3 className="text-2xl font-semibold pb-3 mb-6 border-b-2  border-gray-400">
                  Quick Facts
                </h3>

                <div className="space-y-5 text-slate-700">
                  <p>
                    <span className="font-semibold">Released:</span>{" "}
                    {tool.release_year}
                  </p>
                  <p>
                    <span className="font-semibold">Type:</span> {tool.type}
                  </p>
                  <p>
                    <span className="font-semibold">Creator:</span>{" "}
                    {tool.creator}
                  </p>
                </div>
              </div>
            </div>

            {isLoggedIn && /*user.role === "user" &&*/ (
              <button
                onClick={() => addFavorite("tool", id, tool.name)}
                className="mb-4 w-full bg-violet-500 text-white py-3 rounded-md hover:bg-violet-600"
              >
                Bookmark This Tool
              </button>
            )}

            <button
              onClick={() => navigate("/tools")}
              className="w-full bg-gray-400 text-white py-3 rounded-md hover:bg-gray-500"
            >
              Return to Tool Gallery
            </button>

            {isLoggedIn && user.role === "admin" && (
              <button
                onClick={() => navigate(`/tools/${tool.id}/edit`)}
                className="my-4 w-full bg-amber-500 text-white py-3 rounded-md hover:bg-amber-600"
              >
                Edit This Tool
              </button>
            )}

            {isLoggedIn && user.role === "admin" && (
              <button
                onClick={() => handleDelete()}
                className="mb-4 w-full bg-red-400 text-white py-3 rounded-md hover:bg-red-500"
              >
                Delete This Tool
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default ToolDetails;
