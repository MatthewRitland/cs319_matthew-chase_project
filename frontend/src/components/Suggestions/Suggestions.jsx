import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Suggestions = () => {
  const navigate = useNavigate();

  const isLoggedIn = localStorage.getItem("user") !== null;
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!isLoggedIn) {
      navigate("/login");
    }
  }, []);

  return (
    <div className="bg-[url('/public/bg1.jpg')] bg-cover bg-center bg-fixed">
      <div className="w-full bg-[#243B5A]/95 text-white py-12 px-6">
        <h1 className="text-5xl font-bold text-center my-8">Suggestions</h1>

        <p className="text-center mb-10 text-lg max-w-3xl mx-auto">
          Submit new languages, tools, or modifications to help improve{" "}
          <span className="text-[#F9E9A8]">The Coding Compendium</span>.
        </p>

        {isLoggedIn && user.role === "admin" && (
          <div className="max-w-7xl mx-auto px-6 py-6">
            <button
              onClick={() => navigate("/suggestions/list")}
              className="w-full bg-violet-500 text-white py-4 rounded-xl text-lg font-semibold 
               hover:bg-violet-600 shadow-md hover:shadow-lg"
            >
              View Pending Suggestions
            </button>
          </div>
        )}
      </div>
      <div className="bg-slate-100/95 min-h-screen py-20">


        <div className="px-6 pb-20 grid grid-cols-1 md:grid-cols-3 gap-10 max-w-7xl mx-auto">
          <div
            onClick={() =>
              setTimeout(() => navigate("/suggestions/create?type=language"), 250)
            }
            className="group cursor-pointer bg-white rounded-2xl shadow-sm border border-gray-200 
               transition-all duration-200 hover:shadow-[0_0_40px_rgba(139,92,246,0.28)]
               hover:-translate-y-2 active:scale-[.98] flex flex-col items-center p-8"
          >
            <div className="w-full bg-violet-100 rounded-xl p-10 mb-6 flex justify-center">
              <img
                src="/language.png"
                alt="languages icon"
                className="h-40 object-contain transition-transform duration-200 group-hover:scale-105"
              />
            </div>

            <h2 className="text-3xl font-semibold text-center mb-3 tracking-tight">
              New Language
            </h2>

            <span className="px-4 py-1 text-xs font-semibold rounded-full bg-violet-100 text-violet-700 shadow-sm">
              Create a new language card
            </span>
          </div>

          <div
            onClick={() =>
              setTimeout(() => navigate("/suggestions/create?type=tool"), 250)
            }
            className="group cursor-pointer bg-white rounded-2xl shadow-sm border border-gray-200 
               transition-all duration-200 hover:shadow-[0_0_40px_rgba(249,115,22,0.28)]
               hover:-translate-y-2 active:scale-[.98] flex flex-col items-center p-8"
          >
            <div className="w-full bg-orange-100 rounded-xl p-10 mb-6 flex justify-center">
              <img
                src="/tools.png"
                alt="tools icon"
                className="h-40 object-contain transition-transform duration-200 group-hover:scale-105"
              />
            </div>

            <h2 className="text-3xl font-semibold text-center mb-3 tracking-tight">
              New Tool
            </h2>

            <span className="px-4 py-1 text-xs font-semibold rounded-full bg-orange-100 text-orange-700 shadow-sm">
              Create a new tool card
            </span>
          </div>

          <div
            onClick={() =>
              setTimeout(() => navigate("/suggestions/create?type=modify"), 250)
            }
            className="group cursor-pointer bg-white rounded-2xl shadow-sm border border-gray-200 
               transition-all duration-200 hover:shadow-[0_0_40px_rgba(20,184,166,0.28)]
               hover:-translate-y-2 active:scale-[.98] flex flex-col items-center p-8"
          >
            <div className="w-full bg-teal-100 rounded-xl p-10 mb-6 flex justify-center">
              <img
                src="/modify.png"
                alt="modification icon"
                className="h-40 object-contain transition-transform duration-200 group-hover:scale-105"
              />
            </div>

            <h2 className="text-3xl font-semibold text-center mb-3 tracking-tight">
              Modification
            </h2>

            <span className="px-4 py-1 text-xs font-semibold rounded-full bg-teal-100 text-teal-700 shadow-sm">
              Suggest edits to an existing card
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Suggestions;
