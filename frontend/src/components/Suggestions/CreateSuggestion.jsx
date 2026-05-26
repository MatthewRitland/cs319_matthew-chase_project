import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import TypeSelector from "./ModifyTypeSelector";
import TargetSelector from "./ModifyTargetSelector";
import SuggestionForm from "./SuggestionForm";

const CreateSuggestion = () => {
  const [modifyType, setModifyType] = useState(null);
  const [targets, setTargets] = useState([]);
  const [targetId, setTargetId] = useState("-1");
  const [message, setMessage] = useState("");
  const [suggestion, setSuggestion] = useState({
    name: "",
    logo_url: "",
    release_year: 2026,
    creator: "",
    description: "",
    use_cases: [],
    level: "",
    typing: "",
    paradigms: "",
    advantages: [],
    type: "",
    popularity: "",
    languages: [],
  });

  const navigate = useNavigate();
  const [params] = useSearchParams();
  const type = params.get("type");

  const user = JSON.parse(localStorage.getItem("user"));

  // if user is not logged in or the url is invalid, send them away
  useEffect(() => {
    if (!user) navigate("/login");
    if (type !== "language" && type !== "tool" && type !== "modify") {
      navigate("/suggestions");
    }
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 400, behavior: "smooth" });
  }, [message]);

  // if the modification type is changed, wipe info.
  useEffect(() => {
    if (type === "modify" && modifyType) {
      setTargetId("-1");
      setSuggestion({
        name: "",
        logo_url: "",
        release_year: 2026,
        creator: "",
        description: "",
        use_cases: [],
        level: "",
        typing: "",
        paradigms: "",
        advantages: [],
        type: "",
        popularity: "",
        languages: [],
      });
      fetchTargets();
    }
  }, [modifyType]);

  // if the modification target is changed, insert the new relevant data into suggestion
  useEffect(() => {
    if (!targetId) return;
    const target = targets.find((t) => t.id === Number(targetId));
    if (!target) return;
    setSuggestion({
      name: target.name ? target.name : "",
      logo_url: target.logo_url ? target.logo_url : "",
      release_year: target.release_year ? Number(target.release_year) : 2026,
      creator: target.creator ? target.creator : "",
      description: target.description ? target.description : "",
      use_cases: target.use_cases ? target.use_cases : [],
      level: target.level ? target.level : "",
      typing: target.typing ? target.typing : "",
      paradigms: target.paradigms ? target.paradigms : "",
      advantages: target.advantages ? target.advantages : [],
      type: target.type ? target.type : "",
      popularity: target.popularity ? target.popularity : "",
      languages: target.languages ? target.languages : [],
    });
  }, [targetId]);

  // find the items that match the selected modification type
  const fetchTargets = async () => {
    const endpoint =
      modifyType === "language"
        ? "http://127.0.0.1:8081/api/languages"
        : "http://127.0.0.1:8081/api/tools";

    try {
      const res = await fetch(endpoint);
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
      setTargets(data);
    } catch {
      setMessage("Server error");
      navigate("/500");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      suggested_by: user.id,
      type: type === "modify" ? modifyType : type,
      target_id: type === "modify" ? Number(targetId) : null,
      suggestion: suggestion,
    };

    // if a primary field is empty, show error message
    if (
      !suggestion.name ||
      !suggestion.logo_url ||
      !suggestion.description ||
      !suggestion.creator ||
      !suggestion.release_year
    ) {
      setMessage("Please fill out all fields");
      return;
    }

    // if a secondary field is empty, show error message
    if (
      payload.type === "language" &&
      (!suggestion.level || !suggestion.typing || !suggestion.paradigms)
    ) {
      setMessage("Please fill out all fields");
      return;
    }

    // if a secondary field is empty, show error message
    if (
      payload.type === "tool" &&
      (!suggestion.type || !suggestion.popularity)
    ) {
      setMessage("Please fill out all fields");
      return;
    }

    // if a modification target has not been chosen, show error message
    if (type === "modify" && payload.target_id === -1) {
      setMessage("Please select a card to modify");
      return;
    }

    const token = localStorage.getItem("token");

    try {
      const res = await fetch("http://127.0.0.1:8081/api/suggestions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-auth": token,
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const error = await res.json();
        setMessage(error.message);
        return;
      }
      setMessage("Suggestion has been created!");
      setTimeout(() => {
        navigate("/suggestions");
      }, 1500);
    } catch {
      setMessage("Server error");
      navigate("/500");
    }
  };

  return (
    <div
      className={`min-h-screen pb-20 ${
        type === "language"
          ? "bg-violet-50"
          : type === "tool"
            ? "bg-orange-50"
            : "bg-teal-50"
      }`}
    >
      <div className="w-full bg-[#243B5A] text-white py-12 px-6 mb-16">
        <h1 className="text-5xl font-bold text-center my-8">
          {type === "modify"
            ? "Suggest a Modification"
            : type === "language"
              ? "Create Language Suggestion"
              : "Create Tool Suggestion"}
        </h1>

        <p className="text-center mb-10 text-lg max-w-3xl mx-auto">
          Fill out the form below to submit your suggestion to{" "}
          <span className="text-[#F9E9A8]">The Coding Compendium</span>.
        </p>
      </div>

      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-10 border border-gray-200">
        {message && (
          <div
            className={`mb-6 p-4 rounded-lg ${
              message === "Suggestion has been created!"
                ? "text-green-700 bg-green-100"
                : "text-red-700 bg-red-100"
            }`}
          >
            {message}
          </div>
        )}

        {/* if suggestion type is modification, show type selector */}
        {type === "modify" && (
          <TypeSelector modifyType={modifyType} setModifyType={setModifyType} />
        )}

        {/* if suggestion type is modification and type has been selected, show target selector */}
        {type === "modify" && modifyType && (
          <TargetSelector
            targets={targets}
            targetId={targetId}
            setTargetId={setTargetId}
          />
        )}

        {/* if suggestion type is not modification or modification type has been selected, show tailored form */}
        {(type !== "modify" || modifyType) && (
          <SuggestionForm
            type={type}
            modifyType={modifyType}
            suggestion={suggestion}
            setSuggestion={setSuggestion}
            handleSubmit={handleSubmit}
          />
        )}
      </div>
    </div>
  );
};

export default CreateSuggestion;
