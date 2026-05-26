import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const About = () => {
  const [openFAQ, setOpenFAQ] = useState([]);
  const [faqs, setFaqs] = useState([]);
  const [team, setTeam] = useState([]);
  const [contributors, setContributors] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchAboutData();
  }, []);

  const fetchAboutData = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8081/api/about");
      if (!res.ok) {
        alert("Failed to load About Page data");
        return;
      }

      const data = await res.json();
      console;

      setFaqs(data.faqs ? data.faqs : []);
      setTeam(data.team ? data.team : []);
      setContributors(data.contributors ? data.contributors : []);
    } catch (err) {
      alert("Server error");
      navigate("/500");
    }
  };

  const toggleFAQ = (index) => {
    setOpenFAQ((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index],
    );
  };

  return (
    <div className="min-h-screen">
      <div className="w-full bg-[#243B5A] text-white py-12 px-6">
        <h1 className="text-5xl font-bold text-center my-8">About Us</h1>

        <p className="text-center mb-10 text-lg">
          Compilation of our Team Information, FAQ Questions, and Contributors!
        </p>
      </div>

      <div className="h-10 bg-gray-300"></div>

      <div className="px-16 py-20 bg-slate-100">
        <h2 className="text-4xl font-semibold mb-6 border-b-2 border-gray-400 pb-5">
          Project Team
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {team.length === 0 && (
            <p className="text-slate-600 italic">No team members listed.</p>
          )}

          {team.map((member, index) => (
            <div
              key={index}
              className="bg-slate-50 border border-gray-200 rounded-xl p-6 mt-10 shadow-sm hover:shadow-[0_0_40px_rgba(130,130,255,0.28)]
                    hover:-translate-y-1 transition-all duration-200"
            >
              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <img
                    src={member.pfp_url}
                    alt={member.name}
                    className="w-40 h-40 object-cover rounded-xl"
                  />
                </div>
                <div className="w-px bg-gray-300"></div>

                <div className="flex flex-col">
                  <h3 className="text-2xl font-semibold mb-1">{member.name}</h3>
                  <p className="text-violet-700 font-medium mb-5">
                    {member.role}
                  </p>
                  <p className="text-slate-700 mb-10">{member.bio}</p>
                  <p className="text-sm text-slate-600">
                    <span className="font-semibold">Contact:</span>{" "}
                    <a
                      href={`mailto:${member.contact}`}
                      className="text-blue-500 hover:text-blue-800 underline"
                    >
                      {member.contact}
                    </a>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="h-10 bg-gray-300"></div>

      <div className="px-16 py-20 bg-slate-200">
        <h2 className="text-4xl font-semibold mb-6 border-b-2 border-gray-400 pb-5">
          Frequently Asked Questions
        </h2>

        <div className="space-y-4">
          {faqs.length === 0 && (
            <p className="text-slate-600 italic">No FAQs available.</p>
          )}

          {faqs.map((faq, index) => (
            <div
              key={index}
              onClick={() => toggleFAQ(index)}
              className={`hover:-translate-y-0.5 transition-all duration-200 border border-blue-100 rounded-xl p-4 shadow-sm cursor-pointer hover:shadow-[0_0_20px_rgba(130,130,255,0.18)] ${
                openFAQ.includes(index) ? "bg-blue-50" : "bg-white"
              }`}
            >
              <div className="w-full flex justify-between items-center">
                <span className="text-lg font-semibold text-slate-800">
                  {faq.question}
                </span>
                <span className="text-xl font-extrabold text-violet-500">
                  {openFAQ.includes(index) ? "-" : "+"}
                </span>
              </div>

              {openFAQ.includes(index) && (
                <p className="border-t-2 border-gray-400 pt-3 mt-3 text-slate-700 leading-relaxed">
                  {faq.answer}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="h-10 bg-gray-300"></div>

      <div className="px-16 py-20 bg-slate-100">
        <h2 className="text-4xl font-semibold mb-6 border-b-2 border-gray-400 pb-5">
          Contributors
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-10">
          {contributors.length === 0 && (
            <p className="text-slate-600 italic">No contributors listed.</p>
          )}

          {contributors.map((person, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm"
            >
              <h3 className="text-2xl font-semibold mb-1">{person.name}</h3>
              <p className="text-violet-700 font-medium mb-4">{person.role}</p>
              <p className="text-sm text-slate-600">{person.bio}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="h-10 bg-gray-300"></div>
    </div>
  );
};

export default About;
