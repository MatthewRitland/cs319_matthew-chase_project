import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Languages = () => {
  const [languages, setLanguages] = useState([]);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchLanguages();
  }, []);

  const fetchLanguages = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8081/api/languages");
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
      setLanguages(data);
    } catch (e) {
      setMessage("Server error");
      navigate("/500");
    }
  };

  const filteredLanguages = languages.filter((lang) =>
    lang.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="bg-[url('/public/bg1.jpg')] bg-cover bg-center bg-fixed">
      <div className="min-h-screen flex flex-col">
        <div className="w-full bg-[#243B5A]/95 text-white py-12 px-6">
          <h1 className="text-5xl font-bold text-center my-8">
            Programming Languages
          </h1>

          <p className="text-center mb-10 text-lg">
            Click any language card to view more details
          </p>

          <div className="flex justify-center mb-20">
            <input
              type="text"
              placeholder="Search languages..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full max-w-md px-4 py-2 rounded-xl border border-gray-300 
               shadow-sm focus:outline-none focus:ring-2 focus:ring-violet-400 
               focus:border-violet-400 transition"
            />
          </div>
        </div>

        <div className="px-16 py-20 flex-grow bg-slate-100/95">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
            {filteredLanguages.map((lang) => (
              <div
                key={lang.id}
                onClick={() =>
                  setTimeout(() => navigate(`/languages/${lang.id}`), 250)
                }
                className="group cursor-pointer bg-white rounded-2xl shadow-sm border border-gray-200 
                    transition-all duration-200 hover:shadow-[0_0_40px_rgba(139,92,246,0.28)]
                    hover:-translate-y-2 active:scale-[.98] flex flex-col items-center p-8"
              >
                <div
                  className="w-full bg-violet-50 rounded-xl p-8 mb-6 flex 
                    justify-center"
                >
                  <img
                    src={lang.logo_url}
                    alt={lang.name}
                    className="h-40 object-contain transition-transform duration-200 group-hover:scale-105"
                  />
                </div>

                <h2 className="text-3xl font-semibold text-center mb-3 tracking-tight">
                  {lang.name}
                </h2>

                <span className="px-4 py-1 text-xs font-semibold rounded-full bg-violet-100 text-violet-700 shadow-sm">
                  {lang.release_year}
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
    </div>
  );
};

export default Languages;
