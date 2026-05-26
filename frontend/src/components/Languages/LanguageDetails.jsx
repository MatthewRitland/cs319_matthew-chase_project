import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { addFavorite } from "../../helpers/favoriteHelper";

const LanguageDetails = () => {
  const { id } = useParams();
  const [language, setLanguage] = useState(null);
  const navigate = useNavigate();

  const isLoggedIn = localStorage.getItem("user") !== null;
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetchLanguage();
  }, []);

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
        alert(error.message);
        return;
      }

      const data = await res.json();
      setLanguage(data);
    } catch (e) {
      navigate("/500");
    }
  };

  const handleDelete = async () => {
    try {
      const confirmDelete = window.confirm(
        "Are you sure you want to delete this language?",
      );
      if (!confirmDelete) return;

      const token = localStorage.getItem("token");
      const res = await fetch(
        "http://127.0.0.1:8081/api/languages/" + language.id,
        {
          method: "DELETE",
          headers: {
            "x-auth": token,
          },
        },
      );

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

      navigate("/languages");
    } catch (e) {
      setMessage("Server error");
      navigate("/500");
    }
  };

  return (
    <div className="px-6 py-12 flex justify-center bg-slate-100 min-h-screen">
      <div className="bg-white shadow-lg rounded-2xl p-10 max-w-4xl w-full border border-gray-100">
        {language && (
          <>
            <div className="bg-violet-50 rounded-xl p-8 mb-8 flex justify-center">
              <img
                src={language.logo_url}
                alt={language.name}
                className="h-50 object-contain"
              />
            </div>

            <div className="flex items-center justify-between mb-6">
              <h1 className="text-5xl font-bold tracking-tight">
                {language.name}
              </h1>

              <span
                className={`px-4 py-1.5 text-sm font-semibold rounded-full
                    ${
                      language.level === "High"
                        ? "bg-green-100 text-green-700"
                        : language.level === "Mid"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                    }`}
              >
                {language.level} Level
              </span>
            </div>

            {language.description && (
              <p className="text-lg text-slate-700 leading-relaxed mb-10">
                {language.description}
              </p>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-18">
              <div className="md:col-span-2 space-y-10">
                {language.advantages && language.advantages.length > 0 && (
                  <section>
                    <h2 className="text-2xl font-semibold mb-3">
                      Advantages of {language.name}
                    </h2>
                    <ul className="list-disc pl-6 text-slate-700 space-y-2">
                      {language.advantages.map((adv, index) => (
                        <li key={index}>{adv}</li>
                      ))}
                    </ul>
                  </section>
                )}
                {(!language.advantages || language.advantages.length <= 0) && (
                  <section>
                    <h2 className="text-2xl font-semibold mb-3">
                      Advantages of {language.name}
                    </h2>
                    <ul className="list-disc pl-6 text-slate-700 space-y-2">
                      <li>None Listed</li>
                    </ul>
                  </section>
                )}
                {language.use_cases && language.use_cases.length > 0 && (
                  <section>
                    <h2 className="text-2xl font-semibold mb-3">
                      Common Use Cases
                    </h2>
                    <ul className="list-disc pl-6 text-slate-700 space-y-2">
                      {language.use_cases.map((use, index) => (
                        <li key={index}>{use}</li>
                      ))}
                    </ul>
                  </section>
                )}
                {(!language.use_cases || language.use_cases.length <= 0) && (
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
                    {language.release_year}
                  </p>
                  <p>
                    <span className="font-semibold">Typing:</span>{" "}
                    {language.typing}
                  </p>
                  <p>
                    <span className="font-semibold">Paradigms:</span>{" "}
                    {language.paradigms}
                  </p>
                  <p>
                    <span className="font-semibold">Creator:</span>{" "}
                    {language.creator}
                  </p>
                </div>
              </div>
            </div>

            {isLoggedIn && /*user.role === "user" &&*/ (
              <button
                onClick={() => addFavorite("language", id, language.name)}
                className="mb-4 w-full bg-violet-500 text-white py-3 rounded-md hover:bg-violet-600"
              >
                Bookmark This Language
              </button>
            )}

            <button
              onClick={() => navigate("/languages")}
              className="w-full bg-gray-400 text-white py-3 rounded-md hover:bg-gray-500"
            >
              Return to Language Gallery
            </button>

            {isLoggedIn && user.role === "admin" && (
              <button
                onClick={() => navigate(`/languages/${language.id}/edit`)}
                className="my-4 w-full bg-amber-500 text-white py-3 rounded-md hover:bg-amber-600"
              >
                Edit This Language
              </button>
            )}

            {isLoggedIn && user.role === "admin" && (
              <button
                onClick={() => handleDelete()}
                className="mb-4 w-full bg-red-400 text-white py-3 rounded-md hover:bg-red-500"
              >
                Delete This Language
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default LanguageDetails;
