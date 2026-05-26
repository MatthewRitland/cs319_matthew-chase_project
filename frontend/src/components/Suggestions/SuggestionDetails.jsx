import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const SuggestionDetails = () => {
  const { id } = useParams();
  const [suggestion, setSuggestion] = useState(null);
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
    fetchSuggestion();
  }, []);

  const fetchSuggestion = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("http://127.0.0.1:8081/api/suggestions/" + id, {
        headers: { "x-auth": token },
      });

      if (!res.ok) {
        if (res.status === 404) {
          return navigate("/404");
        }
        if (res.status === 500) {
          return navigate("/500");
        }
        const error = await res.json();
        alert(error.message);
        return;
      }

      const data = await res.json();
      setSuggestion(data);
    } catch (e) {
      navigate("/500");
    }
  };

  const handleApprove = async () => {
    const confirmAction = window.confirm("Approve this suggestion?");
    if (!confirmAction) return;

    const token = localStorage.getItem("token");
    try {
      const res = await fetch("http://127.0.0.1:8081/api/suggestions/" + id, {
        method: "PUT",
        headers: { "x-auth": token },
      });

      if (!res.ok) {
        if (res.status === 500) {
          return navigate("/500");
        }
        const error = await res.json();
        alert(error.message);
        return;
      }

      setTimeout(() => {
        alert("Suggestion successfully approved!");
      }, 300);
      setTimeout(() => {
        navigate("/suggestions/list");
      }, 300);
    } catch (e) {
      navigate("/500");
    }
  };

  const handleDeny = async () => {
    const confirmAction = window.confirm("Deny this suggestion?");
    if (!confirmAction) return;

    const token = localStorage.getItem("token");
    try {
      const res = await fetch("http://127.0.0.1:8081/api/suggestions/" + id, {
        method: "DELETE",
        headers: { "x-auth": token },
      });

      if (!res.ok) {
        if (res.status === 500) {
          return navigate("/500");
        }
        const error = await res.json();
        alert(error.message);
        return;
      }

      setTimeout(() => {
        alert("Suggestion successfully denied!");
      }, 300);
      setTimeout(() => {
        navigate("/suggestions/list");
      }, 300);
    } catch (e) {
      navigate("/500");
    }
  };

  return (
    <div className="px-6 py-12 flex justify-center bg-slate-100 min-h-screen">
      <div className="bg-white shadow-lg rounded-2xl p-10 max-w-4xl w-full border border-gray-100">
        {suggestion && (
          <>
            <div
              className={`rounded-xl p-8 mb-8 flex justify-center ${
                suggestion.type === "language"
                  ? "bg-violet-50"
                  : suggestion.type === "tool"
                    ? "bg-orange-50"
                    : "bg-teal-50"
              }`}
            >
              <img
                src={suggestion.suggestion.logo_url}
                alt={`${suggestion.suggestion.name} logo`}
                className="h-50 object-contain"
              />
            </div>

            <div className="flex items-center justify-between mb-6">
              <h1 className="text-5xl font-bold tracking-tight">
                {suggestion.suggestion.name}
              </h1>

              <div>
                <span
                  className={`px-4 py-1.5 text-sm font-semibold rounded-full
                ${
                  suggestion.type === "language"
                    ? "bg-violet-100 text-violet-700"
                    : "bg-orange-100 text-orange-700"
                }`}
                >
                  {suggestion.type.charAt(0).toUpperCase() +
                    suggestion.type.slice(1)}
                </span>
                {suggestion.target_id && (
                  <span className="ml-2 px-4 py-1.5 text-xs font-semibold rounded-full text-teal-700 bg-teal-100">
                    Modification
                  </span>
                )}
              </div>
            </div>

            <p className="text-lg text-slate-700 leading-relaxed mb-10">
              {suggestion.suggestion.description}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
              <div className="md:col-span-2 space-y-10">
                <p>
                  <span className="font-semibold">Suggested By:</span>{" "}
                  {suggestion.suggested_by
                    ? suggestion.suggested_by_name +
                      ", uid=" +
                      suggestion.suggested_by
                    : "Unknown"}
                </p>
                <p>
                  <span className="font-semibold">Logo URL:</span>{" "}
                  {suggestion.suggestion.logo_url}
                </p>
                {suggestion.type === "language" && (
                  <>
                    {suggestion.suggestion.advantages &&
                      suggestion.suggestion.advantages.length > 0 && (
                        <section>
                          <h2 className="text-2xl font-semibold mb-3">
                            Advantages of {suggestion.suggestion.name}
                          </h2>
                          <ul className="list-disc pl-6 text-slate-700 space-y-2">
                            {suggestion.suggestion.advantages.map(
                              (adv, index) => (
                                <li key={index}>{adv}</li>
                              ),
                            )}
                          </ul>
                        </section>
                      )}
                    {(!suggestion.suggestion.advantages ||
                      suggestion.suggestion.advantages.length <= 0) && (
                      <section>
                        <h2 className="text-2xl font-semibold mb-3">
                          Advantages of {suggestion.suggestion.name}
                        </h2>
                        <ul className="list-disc pl-6 text-slate-700 space-y-2">
                          <li>None Listed</li>
                        </ul>
                      </section>
                    )}
                  </>
                )}

                {suggestion.type === "tool" && (
                  <>
                    {suggestion.suggestion.languages &&
                      suggestion.suggestion.languages.length > 0 && (
                        <section>
                          <h2 className="text-2xl font-semibold mb-3">
                            Languages for {suggestion.suggestion.name}
                          </h2>
                          <ul className="list-disc pl-6 text-slate-700 space-y-2">
                            {suggestion.suggestion.languages.map(
                              (lang, index) => (
                                <li key={index}>{lang}</li>
                              ),
                            )}
                          </ul>
                        </section>
                      )}
                    {(!suggestion.suggestion.languages ||
                      suggestion.suggestion.languages.length <= 0) && (
                      <section>
                        <h2 className="text-2xl font-semibold mb-3">
                          Languages for {suggestion.suggestion.name}
                        </h2>
                        <ul className="list-disc pl-6 text-slate-700 space-y-2">
                          <li>None Listed</li>
                        </ul>
                      </section>
                    )}
                  </>
                )}

                {suggestion.suggestion.use_cases &&
                  suggestion.suggestion.use_cases.length > 0 && (
                    <section>
                      <h2 className="text-2xl font-semibold mb-3">
                        Common Use Cases
                      </h2>
                      <ul className="list-disc pl-6 text-slate-700 space-y-2">
                        {suggestion.suggestion.use_cases.map((use, index) => (
                          <li key={index}>{use}</li>
                        ))}
                      </ul>
                    </section>
                  )}
                {(!suggestion.suggestion.use_cases ||
                  suggestion.suggestion.use_cases.length <= 0) && (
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
                <h3 className="text-2xl font-semibold pb-3 mb-6 border-b-2 border-gray-400">
                  Quick Facts
                </h3>

                <div className="space-y-5 text-slate-700">
                  <p>
                    <span className="font-semibold">Creator:</span>{" "}
                    {suggestion.suggestion.creator}
                  </p>
                  <p>
                    <span className="font-semibold">Released:</span>{" "}
                    {suggestion.suggestion.release_year}
                  </p>
                  {suggestion.suggestion.level && (
                    <p>
                      <span className="font-semibold">Level:</span>{" "}
                      {suggestion.suggestion.level}
                    </p>
                  )}
                  {suggestion.suggestion.typing && (
                    <p>
                      <span className="font-semibold">Typing:</span>{" "}
                      {suggestion.suggestion.typing}
                    </p>
                  )}
                  {suggestion.suggestion.paradigms && (
                    <p>
                      <span className="font-semibold">Paradigms:</span>{" "}
                      {suggestion.suggestion.paradigms}
                    </p>
                  )}
                  {suggestion.suggestion.popularity && (
                    <p>
                      <span className="font-semibold">Popularity:</span>{" "}
                      {suggestion.suggestion.popularity}
                    </p>
                  )}
                  {suggestion.suggestion.type && (
                    <p>
                      <span className="font-semibold">Tool Type:</span>{" "}
                      {suggestion.suggestion.type}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <button
              onClick={handleApprove}
              className="w-full bg-green-500 text-white py-3 rounded-md hover:bg-green-600 mt-8 mb-4"
            >
              Approve Suggestion
            </button>

            <button
              onClick={handleDeny}
              className="w-full bg-red-400 text-white py-3 rounded-md hover:bg-red-500 mb-4"
            >
              Deny Suggestion
            </button>

            <button
              onClick={() => navigate("/suggestions/list")}
              className="w-full bg-gray-400 text-white py-3 rounded-md hover:bg-gray-500"
            >
              Return to Suggestions List
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default SuggestionDetails;
