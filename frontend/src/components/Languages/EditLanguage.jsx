import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const EditLanguage = () => {
  const { id } = useParams();
  const [language, setLanguage] = useState(null);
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
      navigate("/languages/" + id);
      return;
    }
    fetchLanguage();
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [message]);

  const fetchLanguage = async () => {
    try {
      const res = await fetch(`http://127.0.0.1:8081/api/languages/${id}`);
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
      setLanguage(data);
    } catch (e) {
      setMessage("Server error");
      navigate("/500");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !language.name ||
      !language.description ||
      !language.logo_url ||
      !language.creator ||
      !language.release_year ||
      !language.level ||
      !language.typing ||
      !language.paradigms
    ) {
      setMessage("Please fill out all fields");
      return;
    }

    const token = localStorage.getItem("token");

    const res = await fetch(`http://127.0.0.1:8081/api/languages/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "x-auth": token,
      },
      body: JSON.stringify(language),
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

    setMessage("Language has been edited!");
    setTimeout(() => {
      navigate(`/languages/${id}`);
    }, 1500);
  };

  const updateArrayItem = (field, index, value) => {
    const copy = [...language[field]];
    copy[index] = value;
    setLanguage({ ...language, [field]: copy });
  };

  const addArrayItem = (field) => {
    setLanguage({ ...language, [field]: [...language[field], ""] });
  };

  const removeArrayItem = (field, index) => {
    const copy = language[field].filter(
      (fieldItem, fieldIndex) => fieldIndex !== index,
    );
    setLanguage({ ...language, [field]: copy });
  };

  return (
    <div className="px-6 py-12 flex justify-center bg-slate-100 min-h-screen">
      <div className="bg-white shadow-lg rounded-2xl p-10 max-w-3xl w-full">
        <h1 className="text-4xl font-bold mb-6 text-center">Edit Language</h1>

        {message && (
          <div
            className={`mb-6 p-4 rounded-lg ${
              message === "Language has been edited!"
                ? "text-green-700 bg-green-100"
                : "text-red-700 bg-red-100"
            }`}
          >
            {message}
          </div>
        )}

        {language && (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="font-semibold">Name</label>
              <input
                type="text"
                value={language.name}
                onChange={(e) =>
                  setLanguage({ ...language, name: e.target.value })
                }
                className="w-full border mt-1 p-2 rounded focus:outline-none focus:border-violet-300 focus:ring-2 focus:ring-violet-300 transition"
              />
            </div>

            <div>
              <label className="font-semibold">Description</label>
              <textarea
                value={language.description}
                onChange={(e) =>
                  setLanguage({ ...language, description: e.target.value })
                }
                className="w-full border mt-1 p-2 rounded focus:outline-none focus:border-violet-300 focus:ring-2 focus:ring-violet-300 transition"
              />
            </div>

            <div>
              <label className="font-semibold">Logo URL</label>
              <input
                type="text"
                value={language.logo_url}
                onChange={(e) =>
                  setLanguage({ ...language, logo_url: e.target.value })
                }
                className="w-full border mt-1 p-2 rounded focus:outline-none focus:border-violet-300 focus:ring-2 focus:ring-violet-300 transition"
              />
            </div>

            <div>
              <label className="font-semibold">Creator</label>
              <input
                type="text"
                value={language.creator}
                onChange={(e) =>
                  setLanguage({ ...language, creator: e.target.value })
                }
                className="w-full border mt-1 p-2 rounded focus:outline-none focus:border-violet-300 focus:ring-2 focus:ring-violet-300 transition"
              />
            </div>

            <div>
              <label className="font-semibold">Release Year</label>
              <input
                type="number"
                min="1970"
                max="2026"
                value={language.release_year}
                onChange={(e) =>
                  setLanguage({
                    ...language,
                    release_year: Number(e.target.value),
                  })
                }
                className="w-full border mt-1 p-2 rounded focus:outline-none focus:border-violet-300 focus:ring-2 focus:ring-violet-300 transition"
              />
            </div>

            <div>
              <label className="font-semibold block mb-2">
                Level of Abstraction
              </label>
              <div className="flex gap-4">
                {["High", "Mid", "Low"].map((level) => (
                  <button
                    type="button"
                    key={level}
                    onClick={() => setLanguage({ ...language, level: level })}
                    className={`px-4 py-2 rounded-full border 
                        ${
                          language.level === level
                            ? "bg-violet-500 text-white border-violet-500"
                            : "bg-white text-slate-700 border-gray-300 hover:border-violet-400"
                        }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="font-semibold block mb-2">
                Typing Discipline
              </label>
              <div className="flex gap-4">
                {[
                  "Static (Weak)",
                  "Static (Strong)",
                  "Dynamic (Weak)",
                  "Dynamic (Strong)",
                ].map((typing) => (
                  <button
                    type="button"
                    key={typing}
                    onClick={() => setLanguage({ ...language, typing: typing })}
                    className={`px-4 py-2 rounded-full border 
                        ${
                          language.typing === typing
                            ? "bg-violet-500 text-white border-violet-500"
                            : "bg-white text-slate-700 border-gray-300 hover:border-violet-400"
                        }`}
                  >
                    {typing}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="font-semibold">Paradigms</label>
              <input
                type="text"
                value={language.paradigms}
                onChange={(e) =>
                  setLanguage({ ...language, paradigms: e.target.value })
                }
                className="w-full border mt-1 p-2 rounded focus:outline-none focus:border-violet-300 focus:ring-2 focus:ring-violet-300 transition"
              />
            </div>

            <div>
              <label className="font-semibold block mb-2">Advantages</label>

              {language.advantages &&
                language.advantages.map((adv, index) => (
                  <div key={index} className="flex gap-3 mb-2">
                    <input
                      type="text"
                      value={adv}
                      onChange={(e) =>
                        updateArrayItem("advantages", index, e.target.value)
                      }
                      className="w-full border p-2 rounded focus:outline-none focus:border-violet-300 focus:ring-2 focus:ring-violet-300 transition"
                    />
                    <button
                      type="button"
                      onClick={() => removeArrayItem("advantages", index)}
                      className="px-3 py-2 bg-red-400 text-white rounded hover:bg-red-500"
                    >
                      X
                    </button>
                  </div>
                ))}

              <button
                type="button"
                onClick={() => addArrayItem("advantages")}
                className="mt-2 px-4 py-2 bg-violet-500 text-white rounded hover:bg-violet-600"
              >
                + Advantage
              </button>
            </div>

            <div>
              <label className="font-semibold block mb-2">Use Cases</label>

              {language.use_cases &&
                language.use_cases.map((use_case, index) => (
                  <div key={index} className="flex gap-3 mb-2">
                    <input
                      type="text"
                      value={use_case}
                      onChange={(e) =>
                        updateArrayItem("use_cases", index, e.target.value)
                      }
                      className="w-full border p-2 rounded focus:outline-none focus:border-violet-300 focus:ring-2 focus:ring-violet-300 transition"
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
                className="mt-2 px-4 py-2 bg-violet-500 text-white rounded hover:bg-violet-600"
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

export default EditLanguage;
