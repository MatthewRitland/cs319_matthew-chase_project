import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Forums = () => {
  const [threads, setThreads] = useState([]);
  const [selectedThreadId, setSelectedThreadId] = useState(null);
  const [currentMessages, setCurrentMessages] = useState([]);
  const [newThreadName, setNewThreadName] = useState("");
  const [replyInput, setReplyInput] = useState("");
  const [message, setMessage] = useState("");
  const [editingMessageId, setEditingMessageId] = useState(null);
  const [editMessageContent, setEditMessageContent] = useState("");
  const navigate = useNavigate();

  const userId = JSON.parse(localStorage.getItem("user")).id;
  const userName = JSON.parse(localStorage.getItem("user")).name;
  const userRole = JSON.parse(localStorage.getItem("user")).role;

  useEffect(() => {
    const fetchThreads = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login");
        return;
      }

      try {
        const res = await fetch(`http://127.0.0.1:8081/api/forums`, {
          headers: {
            "x-auth": token,
          },
        });

        if (res.ok) {
          const data = await res.json();
          setThreads(data);
        } else {
          setMessage("Failed to load threads.");
        }
      } catch (err) {
        console.error("Error fetching threads:", err);
        setMessage("Server error occurred.");
      }
    };

    fetchThreads();
  }, [navigate]);

  const handleCreateThread = async () => {
    if (!newThreadName.trim()) return;

    const token = localStorage.getItem("token");
    try {
      const res = await fetch(`http://127.0.0.1:8081/api/forums`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-auth": token,
        },
        body: JSON.stringify({ name: newThreadName }),
      });

      if (res.ok) {
        setNewThreadName("");
        setMessage("");

        const reloadRes = await fetch(`http://127.0.0.1:8081/api/forums`, {
          headers: { "x-auth": token }
        });
        if (reloadRes.ok) {
          const data = await reloadRes.json();
          setThreads(data);
        }
      } else {
        setMessage("Failed to create thread.");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSelectThread = async (id) => {
    setSelectedThreadId(id);
    setReplyInput("");

    const token = localStorage.getItem("token");
    try {
      const res = await fetch(`http://127.0.0.1:8081/api/forums/${id}`, {
        headers: {
          "x-auth": token,
        },
      });

      if (res.ok) {
        const data = await res.json();
        setCurrentMessages(data);
      } else {
        setMessage("Failed to load messages.");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handlePostReply = async () => {
    if (!replyInput || !replyInput.trim() || !selectedThreadId) return;

    const token = localStorage.getItem("token");
    try {
      const res = await fetch(`http://127.0.0.1:8081/api/forums/messages`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-auth": token,
        },
        body: JSON.stringify({ thread_id: selectedThreadId, content: replyInput }),
      });

      if (res.ok) {
        setReplyInput("");

        const messagesRes = await fetch(`http://127.0.0.1:8081/api/forums/${selectedThreadId}`, {
          headers: { "x-auth": token }
        });
        if (messagesRes.ok) {
          const data = await messagesRes.json();
          setCurrentMessages(data);
        }
      } else {
        setMessage("Failed to post message.");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteThread = async (threadId) => {
    if (!window.confirm("Are you sure you want to delete this entire thread?")) return;

    const token = localStorage.getItem("token");
    try {
      const res = await fetch(`http://127.0.0.1:8081/api/forums/${threadId}`, {
        method: "DELETE",
        headers: { "x-auth": token },
      });

      if (res.ok || res.status === 204) {
        setThreads(threads.filter((t) => t.id !== threadId));
        setSelectedThreadId(null);
      } else {
        setMessage("Failed to delete thread.");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteMessage = async (messageId) => {
    if (!window.confirm("Are you sure you want to delete this message?")) return;

    const token = localStorage.getItem("token");
    try {
      const res = await fetch(`http://127.0.0.1:8081/api/forums/messages/${messageId}`, {
        method: "DELETE",
        headers: { "x-auth": token },
      });

      if (res.ok || res.status === 204) {
        setCurrentMessages(currentMessages.filter((m) => m.id !== messageId));
      } else {
        setMessage("Failed to delete message.");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSaveMessageEdit = async (messageId) => {
    const token = localStorage.getItem("token");
    try {
      const res = await fetch(`http://127.0.0.1:8081/api/forums/messages/${messageId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "x-auth": token,
        },
        body: JSON.stringify({ content: editMessageContent }),
      });

      if (res.ok) {
        setCurrentMessages(
          currentMessages.map((m) =>
            m.id === messageId ? { ...m, content: editMessageContent } : m
          )
        );
        setEditingMessageId(null);
      } else {
        setMessage("Failed to update message.");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const activeThread = threads
    ? threads.find((t) => t.id === selectedThreadId)
    : null;

  return (
    <div className="min-h-screen flex flex-col bg-[url('/public/bg1.jpg')] bg-cover bg-center bg-fixed">

      <div className="w-full bg-[#243B5A]/95 text-white py-12 px-6 shadow-md z-10">
        <h1 className="text-5xl font-bold text-center my-8">
          Community Forums
        </h1>

        <p className="text-center mb-10 mx-60 text-lg">
          Welcome to the forums, <span className="text-[#F9E9A8]"><strong>{userName}</strong></span>!
          Explore topics below, leave comments, or start a brand new
          <span className="text-[#F9E9A8]"><strong><em> thread </em></strong></span>
          to ask questions.
        </p>

        {/* make a thread */}
        <div className="flex justify-center items-center gap-4 mt-6 max-w-2xl mx-auto">
          <input
            type="text"
            placeholder="What do you want to discuss?"
            value={newThreadName}
            onChange={(e) => setNewThreadName(e.target.value)}
            className="flex-1 px-4 py-3 bg-white rounded-xl text-gray-800 shadow-inner focus:outline-none focus:ring-4 focus:ring-[#F59E0B]"
          />
          <button
            onClick={handleCreateThread}
            className="px-6 py-3 text-lg font-bold rounded-xl shadow-sm transition active:scale-95 cursor-pointer hover:scale-105 bg-[#F59E0B] text-[#243B5A]"
          >
            Create Thread
          </button>
        </div>
      </div>

      <div className="flex-1 px-8 py-10 bg-slate-100/95 flex flex-col items-center">

        {message && (
          <strong className="block mb-6 text-center text-xl text-red-500">
            {message}
          </strong>
        )}

        {/* body */}
        <div className="w-full max-w-7xl h-[650px] bg-[#243B5A]/85 rounded-2xl p-6 flex gap-6">

          {/* left side, scrollable list of threads */}
          <div className="w-1/3 flex flex-col gap-4 overflow-y-auto pr-2">
            {threads.length === 0 ? (
              <div className="text-center text-white text-lg py-10">
                No threads found. Be the first to start a conversation!
              </div>
            ) : (
              threads.map((thread) => (
                <div
                  key={thread.id}
                  onClick={() => handleSelectThread(thread.id)}
                  className={`group rounded-xl p-5 flex flex-col justify-between min-h-[120px] cursor-pointer transition-all duration-200 border-2
                    ${selectedThreadId === thread.id
                      ? "bg-white border-[#F59E0B] shadow-[0_0_20px_rgba(245,158,11,0.4)] scale-[1.02]"
                      : "bg-[#F9E9A8]/10 border-transparent hover:bg-white/50 hover:scale-[1.01]"
                    }`}
                >
                  <h3 className={`font-bold text-xl ${selectedThreadId === thread.id ? "text-[#243B5A]" : "text-white group-hover:text-slate"}`}>
                    {thread.name}
                  </h3>

                  <span className={`self-end text-sm font-bold mt-4 
                    ${selectedThreadId === thread.id ? "text-[#F59E0B]" : "text-[#F9E9A8]"}`}>
                    View Thread
                  </span>
                </div>
              ))
            )}
          </div>

          {/* right side, content for selected thread */}
          <div className="w-2/3 bg-white rounded-xl shadow-inner flex flex-col overflow-hidden">
            {selectedThreadId && activeThread ? (
              <>
                {/* thread header */}
                <div className="bg-slate-50 border-b border-gray-200 px-8 py-6">
                  <h2 className="text-3xl font-bold text-[#243B5A]">
                    {activeThread.name}
                  </h2>
                  {userRole === "admin" && (
                    <p className="text-gray-500 text-sm mt-1 font-semibold">Thread #{activeThread.id}</p>
                  )}
                  {userRole === "admin" && (
                    <button
                      onClick={() => handleDeleteThread(activeThread.id)}
                      className="bg-red-500 text-white px-5 py-2 rounded hover:bg-red-600 transition shadow-sm font-semibold"
                    >
                      Delete Thread
                    </button>
                  )}
                </div>

                {/* messages */}
                {/* Messages Feed */}
                <div className="flex-1 overflow-y-auto p-8 flex flex-col gap-4 bg-slate-100/50">
                  {currentMessages.length === 0 ? (
                    <div className="flex-1 flex items-center justify-center text-gray-400 italic">
                      No messages yet. Be the first to reply!
                    </div>
                  ) : (
                    currentMessages.map((msg) => {
                      const isOwner = msg.user_id === userId;
                      const isAdmin = userRole === "admin";

                      return (
                        <div key={msg.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col">
                          <div className="flex justify-between items-start mb-2">
                            <span className="text-xs font-bold text-violet-500 uppercase tracking-wide">
                              {msg.user_name || "Unknown User"}
                            </span>
                          </div>

                          {editingMessageId === msg.id ? (
                            <div className="flex flex-col gap-2 mt-2">
                              <textarea
                                className="w-full border rounded p-2 text-gray-700 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
                                rows="3"
                                value={editMessageContent}
                                onChange={(e) => setEditMessageContent(e.target.value)}
                              />
                              <div className="flex gap-2 self-end mt-2">
                                <button
                                  onClick={() => setEditingMessageId(null)}
                                  className="bg-gray-200 text-gray-700 px-4 py-2 rounded hover:bg-gray-300 transition"
                                >
                                  Cancel
                                </button>
                                <button
                                  onClick={() => handleSaveMessageEdit(msg.id)}
                                  className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition"
                                >
                                  Save
                                </button>
                              </div>
                            </div>
                          ) : (
                            <>
                              <p className="text-gray-800 text-lg mb-4">{msg.content}</p>

                              {/* actional buttons (visible to owner or admin) */}
                              {(isOwner || isAdmin) && (
                                <div className="flex flex-wrap gap-3 items-center border-t pt-3 mt-auto">

                                  {/* edit button (owner) */}
                                  {isOwner && (
                                    <button
                                      onClick={() => {
                                        setEditingMessageId(msg.id);
                                        setEditMessageContent(msg.content);
                                      }}
                                      className="bg-amber-500 text-white px-4 py-1.5 rounded text-sm hover:bg-amber-600 transition"
                                    >
                                      Edit
                                    </button>
                                  )}

                                  {/* delete button (owner or admin) */}
                                  <button
                                    onClick={() => handleDeleteMessage(msg.id)}
                                    className="bg-red-500 text-white px-4 py-1.5 rounded text-sm hover:bg-red-600 transition"
                                  >
                                    Delete
                                  </button>
                                </div>
                              )}
                            </>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>

                {/* comment box */}
                <div className="p-6 bg-white border-t border-gray-200 flex flex-col gap-3">
                  <textarea
                    className="w-full border border-gray-300 bg-slate-50 rounded-xl p-4 text-gray-800 focus:outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-200 resize-none"
                    rows="3"
                    placeholder="Type your reply here..."
                    value={replyInput}
                    onChange={(e) => setReplyInput(e.target.value)}
                  />
                  <button
                    onClick={handlePostReply}
                    className="self-end px-8 py-3 text-sm font-bold rounded-xl bg-green-500 text-white hover:bg-green-600 hover:shadow-md transition-all active:scale-95"
                  >
                    Post Reply
                  </button>
                </div>
              </>
            ) : (

              // if empty
              <div className="flex-1 flex flex-col items-center justify-center text-gray-400 p-10 text-center">
                <h3 className="text-2xl font-bold text-gray-400 mb-2">Select a Discussion</h3>
                <p className="text-lg">Click on any thread from the list on the left to read messages and join the conversation.</p>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Forums;