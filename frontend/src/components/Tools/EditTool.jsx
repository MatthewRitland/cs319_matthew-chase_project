import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const EditTool = () => {
  const { id } = useParams();
  const [tool, setTool] = useState(null);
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
      navigate("/tools/" + id);
      return;
    }
    fetchTool();
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [message]);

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
        setMessage(error.message);
        return;
      }

      const data = await res.json();
      setTool(data);
    } catch (e) {
      setMessage("Server error");
      navigate("/500");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !tool.name ||
      !tool.description ||
      !tool.logo_url ||
      !tool.creator ||
      !tool.release_year ||
      !tool.type ||
      !tool.popularity
    ) {
      setMessage("Please fill out all fields");
      return;
    }

    const token = localStorage.getItem("token");

    const res = await fetch(`http://127.0.0.1:8081/api/tools/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "x-auth": token,
      },
      body: JSON.stringify(tool),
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

    setMessage("Tool has been edited!");
    setTimeout(() => {
      navigate(`/tools/${id}`);
    }, 1500);
  };

  const updateArrayItem = (field, index, value) => {
    const copy = [...tool[field]];
    copy[index] = value;
    setTool({ ...tool, [field]: copy });
  };

  const addArrayItem = (field) => {
    setTool({ ...tool, [field]: [...tool[field], ""] });
  };

  const removeArrayItem = (field, index) => {
    const copy = tool[field].filter(
      (fieldItem, fieldIndex) => fieldIndex !== index,
    );
    setTool({ ...tool, [field]: copy });
  };

  return (
    <div className="px-6 py-12 flex justify-center bg-slate-100 min-h-screen">
      <div className="bg-white shadow-lg rounded-2xl p-10 max-w-3xl w-full">
        <h1 className="text-4xl font-bold mb-6 text-center">Edit Tool</h1>

        {message && (
          <div
            className={`mb-6 p-4 rounded-lg ${
              message === "Tool has been edited!"
                ? "text-green-700 bg-green-100"
                : "text-red-700 bg-red-100"
            }`}
          >
            {message}
          </div>
        )}

        {tool && (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="font-semibold">Name</label>
              <input
                type="text"
                value={tool.name}
                onChange={(e) => setTool({ ...tool, name: e.target.value })}
                className="w-full border mt-1 p-2 rounded focus:outline-none focus:border-orange-300 focus:ring-2 focus:ring-orange-300 transition"
              />
            </div>

            <div>
              <label className="font-semibold">Logo URL</label>
              <input
                type="text"
                value={tool.logo_url}
                onChange={(e) => setTool({ ...tool, logo_url: e.target.value })}
                className="w-full border mt-1 p-2 rounded focus:outline-none focus:border-orange-300 focus:ring-2 focus:ring-orange-300 transition"
              />
            </div>

            <div>
              <label className="font-semibold">Description</label>
              <textarea
                value={tool.description}
                onChange={(e) =>
                  setTool({ ...tool, description: e.target.value })
                }
                className="w-full border mt-1 p-2 rounded focus:outline-none focus:border-orange-300 focus:ring-2 focus:ring-orange-300 transition"
              />
            </div>

            <div>
              <label className="font-semibold">Creator</label>
              <input
                type="text"
                value={tool.creator}
                onChange={(e) => setTool({ ...tool, creator: e.target.value })}
                className="w-full border mt-1 p-2 rounded focus:outline-none focus:border-orange-300 focus:ring-2 focus:ring-orange-300 transition"
              />
            </div>

            <div>
              <label className="font-semibold">Release Year</label>
              <input
                type="number"
                min="1970"
                max="2026"
                value={tool.release_year}
                onChange={(e) =>
                  setTool({ ...tool, release_year: Number(e.target.value) })
                }
                className="w-full border mt-1 p-2 rounded focus:outline-none focus:border-orange-300 focus:ring-2 focus:ring-orange-300 transition"
              />
            </div>

            <div>
              <label className="font-semibold block mb-2">
                Popularity Tier
              </label>
              <div className="flex gap-4">
                {["Extreme", "High", "Medium", "Low"].map((tier) => (
                  <button
                    type="button"
                    key={tier}
                    onClick={() => setTool({ ...tool, popularity: tier })}
                    className={`px-4 py-2 rounded-full border 
                        ${
                          tool.popularity === tier
                            ? "bg-orange-400 text-white border-orange-400"
                            : "bg-white text-slate-700 border-gray-300 hover:border-orange-300"
                        }`}
                  >
                    {tier}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="font-semibold">Tool Type</label>
              <input
                type="text"
                value={tool.type}
                onChange={(e) => setTool({ ...tool, type: e.target.value })}
                className="w-full border mt-1 p-2 rounded focus:outline-none focus:border-orange-300 focus:ring-2 focus:ring-orange-300 transition"
              />
            </div>

            <div>
              <label className="font-semibold block mb-2">Languages</label>
              {tool.languages &&
                tool.languages.map((lang, index) => (
                  <div key={index} className="flex gap-3 mb-2">
                    <input
                      type="text"
                      value={lang}
                      onChange={(e) =>
                        updateArrayItem("languages", index, e.target.value)
                      }
                      className="w-full border mt-1 p-2 rounded focus:outline-none focus:border-orange-300 focus:ring-2 focus:ring-orange-300 transition"
                    />
                    <button
                      type="button"
                      onClick={() => removeArrayItem("languages", index)}
                      className="px-3 py-2 bg-red-400 text-white rounded hover:bg-red-500"
                    >
                      X
                    </button>
                  </div>
                ))}

              <button
                type="button"
                onClick={() => addArrayItem("languages")}
                className="mt-2 px-4 py-2 bg-orange-400 text-white border-orange-400 rounded hover:bg-orange-500"
              >
                + Language
              </button>
            </div>

            <div>
              <label className="font-semibold block mb-2">Use Cases</label>

              {tool.use_cases &&
                tool.use_cases.map((use_case, index) => (
                  <div key={index} className="flex gap-3 mb-2">
                    <input
                      type="text"
                      value={use_case}
                      onChange={(e) =>
                        updateArrayItem("use_cases", index, e.target.value)
                      }
                      className="w-full border mt-1 p-2 rounded focus:outline-none focus:border-orange-300 focus:ring-2 focus:ring-orange-300 transition"
                    />
                    <button
                      type="button"
                      onClick={() => removeArrayItem("use_cases", index)}
                      className="px-3 py-2 bg-red-400 text-white rounded hover:bg-red-500"
                    >
                      X
                    </button>
                  </div>
                ))}

              <button
                type="button"
                onClick={() => addArrayItem("use_cases")}
                className="mt-2 px-4 py-2 bg-orange-400 text-white border-orange-400 rounded hover:bg-orange-500"
              >
                + Use Case
              </button>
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

export default EditTool;
