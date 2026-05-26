const TargetSelector = ({ targets, targetId, setTargetId }) => {
  return (
    <div className="mb-8">
      <label className="font-semibold">Select Card to Modify</label>
      <select
        value={targetId}
        onChange={(e) => setTargetId(e.target.value)}
        className="w-full border p-2 rounded focus:outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-500"
      >
        <option value="-1">Choose one...</option>
        {targets.map((t) => (
          <option key={t.id} value={t.id}>
            {t.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default TargetSelector;
