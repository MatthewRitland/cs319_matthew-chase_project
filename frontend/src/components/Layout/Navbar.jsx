import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const isLoggedIn = localStorage.getItem("user") !== null;

  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);

  const checkIfUnderline = (path) =>
    `text-lg pb-1 transition ${
      location.pathname === path
        ? "text-[#F59E0B] border-b-1 border-[#F59E0B]"
        : "text-gray-300 border-b-1 border-[#1A1F2E] hover:text-[#FBBF24]"
    }`;

  return (
    <nav className="w-full bg-[#1A1F2E] text-[#E2E8F0] shadow-md">
      <div className="w-full mx-auto py-6 flex items-center justify-between">
        <h1
          className="text-3xl mx-auto font-mono font-semibold tracking-wide"
          onClick={() => navigate("/")}
        >
          <span className="text-[#F59E0B]">&lt; </span>
          <span className="text-[#F9E9A8] hover:text-[#F4D06F]">
            The Coding Compendium
          </span>
          <span className="text-[#F59E0B]"> /&gt;</span>
        </h1>

        <div className="flex items-center gap-8 mx-auto">
          <button
            onClick={() => navigate("/languages")}
            className={checkIfUnderline("/languages")}
          >
            Languages
          </button>

          <button
            onClick={() => navigate("/tools")}
            className={checkIfUnderline("/tools")}
          >
            Tools
          </button>

          {isLoggedIn && (
            <button
              onClick={() => navigate("/suggestions")}
              className={checkIfUnderline("/suggestions")}
            >
              Suggestions
            </button>
          )}

          {isLoggedIn && (
            <button
              onClick={() => navigate("/history")}
              className={checkIfUnderline("/history")}
            >
              History
            </button>
          )}

          {isLoggedIn && (
            <button
              onClick={() => navigate("/forums")}
              className={checkIfUnderline("/forums")}
            >
              Forums
            </button>
          )}

          {isLoggedIn && (
            <button
              onClick={() => navigate("/dashboard")}
              className={checkIfUnderline("/dashboard")}
            >
              Dashboard
            </button>
          )}

          <button
            onClick={() => navigate("/about")}
            className={checkIfUnderline("/about")}
          >
            About Us
          </button>

          {!isLoggedIn && (
            <button
              onClick={() => navigate("/login")}
              className={checkIfUnderline("/login")}
            >
              Login
            </button>
          )}

          {!isLoggedIn && (
            <button
              onClick={() => navigate("/signup")}
              className={checkIfUnderline("/signup")}
            >
              Signup
            </button>
          )}

          {isLoggedIn && (
            <button
              onClick={() => {
                localStorage.removeItem("token");
                localStorage.removeItem("user");
                alert("You have been logged out.");
                window.location.href = "/login";
              }}
              className="text-lg pb-1 text-red-400 hover:text-red-500"
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
