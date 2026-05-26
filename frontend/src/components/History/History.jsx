import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { addFavorite } from "../../helpers/favoriteHelper";

const History = () => {
  const [historicEvents, setHistoricEvents] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const isLoggedIn = localStorage.getItem("user") !== null;
  const user = JSON.parse(localStorage.getItem("user"));


  // effects run after intial render
  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8081/api/history");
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
      setHistoricEvents(data);
    } catch (e) {
      setMessage("Server error");
      navigate("/500");
    } finally {
      setIsLoading(false); // since calling this (and using useState, then if this is called and variable changes, then page is re-rendered)
    }
  };

  const nextHistoricEvent = () => {
    let previousIdx = currentIdx;
    if (previousIdx === historicEvents.length - 1) {
      setCurrentIdx(0);
    } else {
      setCurrentIdx(previousIdx + 1);
    }
  }

  const previousHistoricEvent = () => {
    let previousIdx = currentIdx;
    if (previousIdx === 0) {
      setCurrentIdx(historicEvents.length - 1);
    } else {
      setCurrentIdx(previousIdx - 1);
    }
  }

  // admin only
  const handleDelete = async (id) => {
    try {
      const confirmDelete = window.confirm(
        "Are you sure you want to delete this historic event?",
      );
      if (!confirmDelete) return;

      const token = localStorage.getItem("token");
      const res = await fetch("http://127.0.0.1:8081/api/history/" + id, {
        method: "DELETE",
        headers: {
          "x-auth": token,
        },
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
        alert(error.message);
        return;
      }

      navigate("/history");
    } catch (e) {
      setMessage("Server error");
      navigate("/500");
    }
  };

  // need this so currentHistoricEvent is assigned correctly, page will be blank until fetchHistory finishes
  if (isLoading) return;

  if (historicEvents.length === 0) {
    setMessage("Server error");
    navigate("/500");
    return;
  }

  const currentHistoricEvent = historicEvents[currentIdx];


  return (
    <div className="min-h-screen flex flex-col bg-[url('/public/bg1.jpg')] bg-cover bg-center bg-fixed">
      <div className="w-full bg-[#243B5A]/95 text-white py-12 px-6">
        <h1 className="text-5xl font-bold text-center my-8">
          Computing History
        </h1>
        <p className="text-center mb-10 mx-60 text-lg">
          A Timline of Historical Computing Achievements
        </p>
      </div>

      <div className="flex-1 px-16 py-20 bg-slate-100/95 flex justify-center">

        <div id="animation-carousel" className="relative w-full max-w-5xl shadow-xl" data-carousel="static">
          <div className="relative h-96 overflow-hidden rounded-xl md:h-[36rem] bg-slate-300">

            {historicEvents.map((event, index) => (
              <div
                key={event.id}
                className={`${currentIdx === index ? "flex flex-col" : "hidden"} duration-700 ease-in-out absolute inset-0`}
                data-carousel-item
              >
                <div className="absolute top-0 block w-full h-3/5 object-contain p-4 md:px-20">

                  <img
                    src={event.image_url}
                    className="w-full h-full object-contain"
                    alt={event.title}
                  />

                </div>

                <div className="absolute bottom-0 w-full h-2/5 bg-black/80 px-12 py-6 text-white">
                  <p className="font-bold text-indigo-300">Year: {event.year}</p>
                  <h2 className="text-3xl font-bold mb-2">{event.title}</h2>
                  <p className="mt-2 text-slate-200">{event.description}</p>




                  {/* actionable buttons */}
                  <div className="flex flex-wrap gap-4 items-center">

                    {/* favorite button (all can see) */}
                    { isLoggedIn && (
                      <button
                        onClick={() => addFavorite("history", event.id, event.title)}
                        className="bg-violet-500 text-white px-5 py-2 rounded hover:bg-violet-600 transition"
                      >
                        Bookmark
                      </button>
                    )}

                    {/* admin buttons */}
                    {isLoggedIn && user?.role === "admin" && (
                      <>
                        <button
                          onClick={() => navigate(`/history/${event.id}/edit`)}
                          className="bg-amber-500 text-white px-5 py-2 rounded hover:bg-amber-600 transition"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(event.id)}
                          className="bg-red-500 text-white px-5 py-2 rounded hover:bg-red-600 transition"
                        >
                          Delete
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="absolute bottom-50 left-0 right-0 flex justify-center space-x-3">
            {historicEvents.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setCurrentIdx(index)}
                className="w-3 h-3 bg-white/50 aria-[current=true]:bg-white"
                aria-current={currentIdx === index}
                aria-label={`Slide ${index + 1}`}
                data-carousel-slide-to={index}
              ></button>
            ))}
          </div>

          <button
            type="button"
            onClick={previousHistoricEvent}
            className="absolute top-[30%] -translate-y-1/2 start-0 flex items-center justify-center px-4 cursor-pointer group focus:outline-none"
            data-carousel-prev
          >
            <span className="inline-flex items-center justify-center w-10 h-50 bg-black/30 group-hover:bg-black/50">
              <svg className="w-5 h-5 text-white rtl:rotate-180" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m15 19-7-7 7-7" />
              </svg>
              <span className="sr-only">Previous</span>
            </span>
          </button>

          <button
            type="button"
            onClick={nextHistoricEvent}
            className="absolute top-[30%] -translate-y-1/2 end-0 flex items-center justify-center px-4 cursor-pointer group focus:outline-none"
            data-carousel-next
          >
            <span className="inline-flex items-center justify-center w-10 h-50 bg-black/30 group-hover:bg-black/50">
              <svg className="w-5 h-5 text-white rtl:rotate-180" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m9 5 7 7-7 7" />
              </svg>
              <span className="sr-only">Next</span>
            </span>
          </button>
        </div>

      </div>
    </div>
  );
};

export default History;


