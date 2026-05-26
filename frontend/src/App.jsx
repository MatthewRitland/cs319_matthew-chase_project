import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Navbar from "./components/Layout/Navbar.jsx";
import Footer from "./components/Layout/Footer.jsx";
import Home from "./components/Home.jsx";
import Login from "./components/Login.jsx";
import Signup from "./components/Signup.jsx";
import About from "./components/About.jsx";
import Languages from "./components/Languages/Languages.jsx";
import LanguageDetails from "./components/Languages/LanguageDetails.jsx";
import EditLanguage from "./components/Languages/EditLanguage.jsx";
import Tools from "./components/Tools/Tools.jsx";
import ToolDetails from "./components/Tools/ToolDetails.jsx";
import EditTool from "./components/Tools/EditTool.jsx";
import History from "./components/History/History.jsx";
import EditHistory from "./components/History/EditHistory.jsx";
import Forums from "./components/Forums.jsx";
import Suggestions from "./components/Suggestions/Suggestions.jsx";
import CreateSuggestion from "./components/Suggestions/CreateSuggestion.jsx";
import ListSuggestions from "./components/Suggestions/ListSuggestions.jsx";
import SuggestionDetails from "./components/Suggestions/SuggestionDetails.jsx";
import Dashboard from "./components/Dashboard.jsx";
import AdminDashboard from "./components/AdminDashboard.jsx";
import EditUser from "./components/EditUser.jsx";
import Settings from "./components/Settings.jsx";
import ServerError from "./components/Layout/ServerError.jsx";
import NotFound from "./components/Layout/NotFound.jsx";

const App = () => {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-slate-50">
        <Navbar />
        <main className="flex-1 bg-slate-100">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/about" element={<About />} />
            <Route path="/languages" element={<Languages />} />
            <Route path="/languages/:id" element={<LanguageDetails />} />
            <Route path="/languages/:id/edit" element={<EditLanguage />} />
            <Route path="/tools" element={<Tools />} />
            <Route path="/tools/:id" element={<ToolDetails />} />
            <Route path="/tools/:id/edit" element={<EditTool />} />
            <Route path="/history" element={<History />} />
            <Route path="/history/:id/edit" element={<EditHistory />} />
            <Route path="/forums" element={<Forums />} />
            <Route path="/suggestions" element={<Suggestions />} />
            <Route path="/suggestions/create" element={<CreateSuggestion />} />
            <Route path="/suggestions/list" element={<ListSuggestions />} />
            <Route path="/suggestions/:id" element={<SuggestionDetails />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/dashboard/admin" element={<AdminDashboard />} />
            <Route path="/admin/users/:id" element={<EditUser />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/500" element={<ServerError />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
