const SuggestionForm = ({
  type,
  modifyType,
  suggestion,
  setSuggestion,
  handleSubmit,
}) => {
  const formType = type === "modify" ? modifyType : type;

  // change the item at the provided index in the given json array field
  const updateArrayItem = (field, index, value) => {
    const copy = [...suggestion[field]];
    copy[index] = value;
    setSuggestion({ ...suggestion, [field]: copy });
  };

  // add a new empty item in the given json array field
  const addArrayItem = (field) => {
    setSuggestion({ ...suggestion, [field]: [...suggestion[field], ""] });
  };

  // filter out the item at the provided index in the given json array field (delete)
  const removeArrayItem = (field, index) => {
    const copy = suggestion[field].filter(
      (fieldItem, fieldIndex) => fieldIndex !== index,
    );
    setSuggestion({ ...suggestion, [field]: copy });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="font-semibold">Name</label>
        <input
          type="text"
          value={suggestion.name}
          onChange={(e) =>
            setSuggestion({ ...suggestion, name: e.target.value })
          }
          className="w-full border p-2 rounded focus:outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-500"
        />
      </div>

      <div>
        <label className="font-semibold">Logo URL</label>
        <input
          type="text"
          value={suggestion.logo_url}
          onChange={(e) =>
            setSuggestion({ ...suggestion, logo_url: e.target.value })
          }
          className="w-full border p-2 rounded focus:outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-500"
        />
      </div>

      <div>
        <label className="font-semibold">Description</label>
        <textarea
          value={suggestion.description}
          onChange={(e) =>
            setSuggestion({ ...suggestion, description: e.target.value })
          }
          className="w-full border p-2 rounded h-32 focus:outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-500"
        />
      </div>

      <div>
        <label className="font-semibold">Creator</label>
        <input
          type="text"
          value={suggestion.creator}
          onChange={(e) =>
            setSuggestion({ ...suggestion, creator: e.target.value })
          }
          className="w-full border p-2 rounded focus:outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-500"
        />
      </div>

      <div>
        <label className="font-semibold">Release Year</label>
        <input
          type="number"
          min="1970"
          max="2026"
          value={suggestion.release_year}
          onChange={(e) =>
            setSuggestion({
              ...suggestion,
              release_year: Number(e.target.value),
            })
          }
          className="w-full border p-2 rounded focus:outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-500"
        />
      </div>

      {formType === "language" && (
        <div>
          <label className="font-semibold block mb-2">
            Level of Abstraction
          </label>
          <div className="flex gap-4">
            {["High", "Mid", "Low"].map((level) => (
              <button
                type="button"
                key={level}
                onClick={() => setSuggestion({ ...suggestion, level: level })}
                className={`px-4 py-2 rounded-full border 
                        ${
                          suggestion.level === level
                            ? "bg-violet-500 text-white border-violet-500"
                            : "bg-white text-slate-700 border-gray-300 hover:border-violet-400"
                        }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>
      )}

      {formType === "language" && (
        <div>
          <label className="font-semibold block mb-2">Typing Discipline</label>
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
                onClick={() => setSuggestion({ ...suggestion, typing: typing })}
                className={`px-4 py-2 rounded-full border 
                        ${
                          suggestion.typing === typing
                            ? "bg-violet-500 text-white border-violet-500"
                            : "bg-white text-slate-700 border-gray-300 hover:border-violet-400"
                        }`}
              >
                {typing}
              </button>
            ))}
          </div>
        </div>
      )}

      {formType === "language" && (
        <div>
          <label className="font-semibold">Paradigms</label>
          <input
            type="text"
            value={suggestion.paradigms}
            onChange={(e) =>
              setSuggestion({ ...suggestion, paradigms: e.target.value })
            }
            className="w-full border p-2 rounded focus:outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-500"
          />
        </div>
      )}

      {/* If form is of type language show the following */}
      {formType === "language" && (
        <div>
          <label className="font-semibold block mb-2">Advantages</label>

          {/* If suggestion has exisiting advantage entries, show them with the option to update/delete */}
          {suggestion.advantages &&
            suggestion.advantages.map((adv, index) => (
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

          {/* show the option to add a new empty advantage entry */}
          <button
            type="button"
            onClick={() => addArrayItem("advantages")}
            className="mt-2 px-4 py-2 bg-violet-500 text-white rounded hover:bg-violet-600"
          >
            + Advantage
          </button>
        </div>
      )}

      {formType === "tool" && (
        <div>
          <label className="font-semibold block mb-2">Popularity Tier</label>
          <div className="flex gap-4">
            {["Extreme", "High", "Medium", "Low"].map((tier) => (
              <button
                type="button"
                key={tier}
                onClick={() =>
                  setSuggestion({ ...suggestion, popularity: tier })
                }
                className={`px-4 py-2 rounded-full border 
                        ${
                          suggestion.popularity === tier
                            ? "bg-orange-400 text-white border-orange-400"
                            : "bg-white text-slate-700 border-gray-300 hover:border-orange-300"
                        }`}
              >
                {tier}
              </button>
            ))}
          </div>
        </div>
      )}

      {formType === "tool" && (
        <div>
          <label className="font-semibold">Tool Type</label>
          <input
            type="text"
            value={suggestion.type}
            onChange={(e) =>
              setSuggestion({ ...suggestion, type: e.target.value })
            }
            className="w-full border p-2 rounded focus:outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-500"
          />
        </div>
      )}

      {formType === "tool" && (
        <div>
          <label className="font-semibold block mb-2">Languages</label>
          {suggestion.languages &&
            suggestion.languages.map((lang, index) => (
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
      )}

      <div>
        <label className="font-semibold block mb-2">Use Cases</label>

        {suggestion.use_cases &&
          suggestion.use_cases.map((use_case, index) => (
            <div key={index} className="flex gap-3 mb-2">
              <input
                type="text"
                value={use_case}
                onChange={(e) =>
                  updateArrayItem("use_cases", index, e.target.value)
                }
                className="w-full border mt-1 p-2 rounded focus:outline-none focus:border-teal-300 focus:ring-2 focus:ring-teal-300 transition"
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
          className="mt-2 px-4 py-2 bg-teal-500 text-white border-teal-500 rounded hover:bg-teal-600"
        >
          + Use Case
        </button>
      </div>

      <button
        type="submit"
        className="w-full bg-teal-500 text-white py-3 rounded-md hover:bg-teal-600"
      >
        Submit Suggestion
      </button>
    </form>
  );
};

export default SuggestionForm;
