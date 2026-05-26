import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const navigateFromButton = (path) => {
    const isLoggedIn = localStorage.getItem("token");
    if (isLoggedIn) {
      navigate(path);
    } else {
      navigate("/login");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[url('/public/bg1.jpg')] bg-cover bg-center bg-fixed">
      <div className="w-full bg-[#243B5A]/95 text-white py-12 px-6">
        <h1 className="text-5xl font-bold text-center my-8">
          Welcome To The Coding Compendium!
        </h1>

        <p className="text-center mb-10 mx-60 text-lg">
          <span className="text-[#F9E9A8]">
            <strong>The Coding Compendium</strong>
          </span>{" "}
          provides you with an interactive platform to browse different software
          languages, tools, and other computer related topics. We encourage you
          to contribute new content to our webpage via{" "}
          <span className="text-[#F9E9A8]">
            <strong>
              <em>suggestion submissions</em>
            </strong>
          </span>
          , through the{" "}
          <span className="text-[#F9E9A8]">
            <strong>
              <em>'Suggestions'</em>
            </strong>
          </span>{" "}
          page. Within{" "}
          <span className="text-[#F9E9A8]">
            <strong>The Coding Compendium</strong>
          </span>
          , you can view and discuss tech with fellow tech peers.
        </p>
      </div>

      <div className="flex-1 px-16 py-20 bg-slate-100/95">
        <div className="flex-1 px-4 py-4 bg-[#243B5d]/85 rounded-2xl grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-10">
          <div
            className="group cursor-pointer bg-white rounded-2xl shadow-sm border border-gray-200 
                    transition-all duration-200 hover:shadow-[0_0_40px_rgba(249,115,22,0.28)]
                    flex flex-col items-center p-4 hover:scale-101"
          >
            <div className="w-full h-full bg-[#F9E9A8]/10 rounded-xl p-8 flex flex-col gap-4 justify-center">
              <button
                className="px-12 py-3 text-xl font-semibold rounded-xl bg-violet-100 text-violet-600 shadow-sm 
              hover:bg-violet-200 transition active:scale-95 cursor-pointer hover:scale-105"
                onClick={() => navigateFromButton("/languages")}
              >
                View Programming Languages
              </button>
              <p>
                Explore our extensive library of programming languages,
                detailing their syntax, paradigms, and best use cases.
              </p>
            </div>
          </div>

          <div
            className="group cursor-pointer bg-white rounded-2xl shadow-sm border border-gray-200 
                    transition-all duration-200 hover:shadow-[0_0_40px_rgba(249,115,22,0.28)]
                    flex flex-col items-center p-4 hover:scale-101"
          >
            <div className="w-full h-full bg-[#F9E9A8]/10 rounded-xl p-8 flex flex-col gap-4 justify-center">
              <button
                className="px-12 py-3 text-xl font-semibold rounded-xl bg-violet-100 text-violet-600 shadow-sm 
              hover:bg-violet-200 transition active:scale-95 cursor-pointer hover:scale-105"
                onClick={() => navigateFromButton("/tools")}
              >
                View Development Tools
              </button>
              <p>
                Discover the most popular IDEs, text editors, version control
                systems, and build tools used by professionals.
              </p>
            </div>
          </div>

          <div
            className="group cursor-pointer bg-white rounded-2xl shadow-sm border border-gray-200 
                    transition-all duration-200 hover:shadow-[0_0_40px_rgba(249,115,22,0.28)]
                    flex flex-col items-center p-4 hover:scale-101"
          >
            <div className="w-full h-full bg-[#F9E9A8]/10 rounded-xl p-8 flex flex-col gap-4 justify-center">
              <button
                className="px-12 py-3 text-xl font-semibold rounded-xl bg-violet-100 text-violet-600 shadow-sm 
              hover:bg-violet-200 transition active:scale-95 cursor-pointer hover:scale-105"
                onClick={() => navigateFromButton("/history")}
              >
                View History of Computing
              </button>
              <p>
                Take a journey through time and learn about the groundbreaking
                milestones and pioneers in computer science.
              </p>
            </div>
          </div>

          <div
            className="group cursor-pointer bg-white rounded-2xl shadow-sm border border-gray-200 
                    transition-all duration-200 hover:shadow-[0_0_40px_rgba(249,115,22,0.28)]
                    flex flex-col items-center p-4 hover:scale-101"
          >
            <div className="w-full h-full bg-[#F9E9A8]/10 rounded-xl p-8 flex flex-col gap-4 justify-center">
              <button
                className="px-12 py-3 text-xl font-semibold rounded-xl bg-violet-100 text-violet-600 shadow-sm 
              hover:bg-violet-200 transition active:scale-95 cursor-pointer hover:scale-105"
                onClick={() => navigateFromButton("/suggestions")}
              >
                Make A Suggestion
              </button>
              <p>
                Have a tool or language we missed? Submit a suggestion to our
                admins to help grow the compendium!
              </p>
            </div>
          </div>

          <div
            className="group cursor-pointer bg-white rounded-2xl shadow-sm border border-gray-200 
                    transition-all duration-200 hover:shadow-[0_0_40px_rgba(249,115,22,0.28)]
                    flex flex-col items-center p-4 hover:scale-101"
          >
            <div className="w-full h-full bg-[#F9E9A8]/10 rounded-xl p-8 flex flex-col gap-4 justify-center">
              <button
                className="px-12 py-3 text-xl font-semibold rounded-xl bg-violet-100 text-violet-600 shadow-sm 
              hover:bg-violet-200 transition active:scale-95 cursor-pointer hover:scale-105"
                onClick={() => navigateFromButton("/dashboard")}
              >
                Your Personal Dashboard
              </button>
              <p>
                Access your favorited languages, preferred tools, and your
                personal information all right here.
              </p>
            </div>
          </div>

          <div
            className="group cursor-pointer bg-white rounded-2xl shadow-sm border border-gray-200 
                    transition-all duration-200 hover:shadow-[0_0_40px_rgba(249,115,22,0.28)]
                    flex flex-col items-center p-4 hover:scale-101"
          >
            <div className="w-full h-full bg-[#F9E9A8]/10 rounded-xl p-8 flex flex-col gap-4 justify-center">
              <button
                className="px-12 py-3 text-xl font-semibold rounded-xl bg-violet-100 text-violet-600 shadow-sm 
              hover:bg-violet-200 transition active:scale-95 cursor-pointer hover:scale-105"
                onClick={() => navigateFromButton("/forums")}
              >
                Chat In The User Forums
              </button>
              <p>
                Engage with other developers, ask technical questions, and share
                your insights here.
              </p>
            </div>
          </div>

          <div
            className="group cursor-pointer bg-white rounded-2xl shadow-sm border border-gray-200 
                    transition-all duration-200 hover:shadow-[0_0_40px_rgba(249,115,22,0.28)]
                    flex flex-col items-center p-4 hover:scale-101"
          >
            <div className="w-full h-full bg-[#F9E9A8]/10 rounded-xl p-8 flex flex-col gap-4 justify-center">
              <button
                className="px-12 py-3 text-xl font-semibold rounded-xl bg-violet-100 text-violet-600 shadow-sm 
              hover:bg-violet-200 transition active:scale-95 cursor-pointer hover:scale-105"
                onClick={() => navigateFromButton('/about')}
              >
                Donate!
              </button>
              <p>
                Consider donating to the members of our team! Keeping this website up and mainting it isn't free. Any contribution is greatly appreciated. With your support, we can continue to expand the compendium!
              </p>
            </div>
          </div>

          <div
            className="group cursor-pointer bg-white rounded-2xl shadow-sm border border-gray-200 
                    transition-all duration-200 hover:shadow-[0_0_40px_rgba(249,115,22,0.28)]
                    flex flex-col items-center p-4 hover:scale-101"
          >
            <div className="w-full h-full bg-[#F9E9A8]/10 rounded-xl p-8 flex flex-col gap-4 justify-center">
              <button
                className="px-12 py-3 text-xl font-semibold rounded-xl bg-violet-100 text-violet-600 shadow-sm 
              hover:bg-violet-200 transition active:scale-95 cursor-pointer hover:scale-105"
                onClick={() => navigate("/about")}
              >
                About Us
              </button>
              <p>
                Learn more about the creators behind The Coding Compendium and
                our helpful contributors. We also provide the answers to many
                commonly-asked questions.
              </p>
            </div>
          </div>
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

export default Home;
