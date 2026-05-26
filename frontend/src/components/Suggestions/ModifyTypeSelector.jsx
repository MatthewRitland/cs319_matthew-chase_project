const TypeSelector = ({ modifyType, setModifyType }) => {
  return (
    <div className="mb-8">
      <label className="font-semibold block mb-2">
        What Are You Modifying?
      </label>

      <div className="flex gap-4">
        <button
          type="button"
          onClick={() => setModifyType("language")}
          className={`px-4 py-2 rounded-full border ${
            modifyType === "language"
              ? "bg-violet-500 text-white border-violet-500"
              : "bg-white text-slate-700 border-gray-300 hover:border-violet-400"
          }`}
        >
          Language
        </button>

        <button
          type="button"
          onClick={() => setModifyType("tool")}
          className={`px-4 py-2 rounded-full border ${
            modifyType === "tool"
              ? "bg-orange-400 text-white border-orange-400"
              : "bg-white text-slate-700 border-gray-300 hover:border-orange-300"
          }`}
        >
          Tool
        </button>
      </div>
    </div>
  );
};

export default TypeSelector;
