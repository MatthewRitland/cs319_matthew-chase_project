import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Tools = () => {
  const [tools, setTools] = useState([]);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchTools();
  }, []);

  const fetchTools = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8081/api/tools");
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
      setTools(data);
    } catch (e) {
      setMessage("Server error");
      navigate("/500");
    }
  };

  const filteredTools = tools.filter((tool) =>
    tool.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="min-h-screen flex flex-col  bg-[url('/public/bg1.jpg')] bg-cover bg-center bg-fixed">
      <div className="w-full bg-[#243B5A]/95 text-white py-12 px-6">
        <h1 className="text-5xl font-bold text-center my-8">
          Development Tools
        </h1>

        <p className="text-center mb-10 text-lg">
          Click any tool card to view more details
        </p>

        <div className="flex justify-center mb-20">
          <input
            type="text"
            placeholder="Search tools..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full max-w-md px-4 py-2 rounded-xl border border-gray-300 
               shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-300 
               focus:border-orange-300 transition"
          />
        </div>
      </div>

      <div className="px-16 py-20 flex-1 bg-slate-100/95">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
          {filteredTools.map((tool) => (
            <div
              key={tool.id}
              onClick={() =>
                setTimeout(() => navigate(`/tools/${tool.id}`), 250)
              }
              className="group cursor-pointer bg-white rounded-2xl shadow-sm border border-gray-200 
                    transition-all duration-200 hover:shadow-[0_0_40px_rgba(249,115,22,0.28)]
                    hover:-translate-y-2 active:scale-[.98] flex flex-col items-center p-8"
            >
              <div
                className="w-full bg-orange-50 rounded-xl p-8 mb-6 flex 
                    justify-center"
              >
                <img
                  src={tool.logo_url}
                  alt={tool.name}
                  className="h-40 object-contain transition-transform duration-200 group-hover:scale-105"
                />
              </div>

              <h2 className="text-3xl font-semibold text-center mb-3 tracking-tight">
                {tool.name}
              </h2>

              <span className="px-4 py-1 text-xs font-semibold rounded-full bg-orange-100 text-orange-700 shadow-sm">
                {tool.release_year}
              </span>
            </div>
          ))}
        </div>
      </div>

      {message && (
        <strong className="block mt-10 text-center text-xl text-red-500">
          {message}
        </strong>
      )}
    </div>
  );
};

export default Tools;
