import axios from "axios";
import React, { useState } from "react";
import { XCircle, UserPlus } from "lucide-react";
import { createPortal } from "react-dom";

const CreateUser = () => {
  const [show, setShow] = useState(false);
  const [data, setData] = useState("");
  const [message, setMessage] = useState("");

  const clickHandle = async (e) => {
    e.preventDefault();
    if (!data.trim()) {
      setMessage("⚠️ Please enter a valid name!");
      return;
    }

    try {
      const res = await axios.post("http://localhost:3000/user/register", {
        name: data,
      });
      setMessage(
        `✅ User "${res.data?.data?.name || data}" registered successfully!`
      );
      setData("");
      setTimeout(() => setShow(false), 1000);
    } catch (error) {
      console.error("Error registering user:", error);
      setMessage("❌ Failed to register user.");
    }
  };

  return (
    <div>
      {/* Open Button */}
      <button
        onClick={() => setShow(true)}
        className="flex items-center gap-2 px-5 py-2 rounded-lg bg-pink-500 hover:bg-pink-600 text-white font-semibold transition-all duration-300 shadow-md hover:scale-105"
      >
        <UserPlus size={18} /> Register New User
      </button>

      {/* Modal via Portal */}
      {show &&
        createPortal(
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fadeIn">
            <div className="relative bg-gradient-to-br from-gray-900 via-black to-gray-950 p-6 rounded-2xl shadow-xl border border-pink-400/40 w-[90%] max-w-sm text-white animate-slideUp">
              {/* Close Icon */}
              <button
                onClick={() => setShow(false)}
                className="absolute top-3 right-3 text-pink-400 hover:text-pink-500 transition-all"
              >
                <XCircle size={24} />
              </button>

              <h2 className="text-2xl font-bold text-center text-pink-400 mb-5">
                Register New User
              </h2>

              <form onSubmit={clickHandle} className="flex flex-col gap-4">
                <label className="text-pink-300 font-medium">Name</label>
                <input
                  type="text"
                  value={data}
                  onChange={(e) => setData(e.target.value)}
                  placeholder="Enter user name"
                  className="p-2 rounded-md bg-black/60 border border-pink-400/40 text-white focus:ring-2 focus:ring-pink-500 outline-none"
                />

                <button
                  type="submit"
                  className="bg-pink-500 hover:bg-pink-600 text-white font-semibold py-2 rounded-lg transition-all duration-200"
                >
                  Submit
                </button>
              </form>

              {message && (
                <p
                  className={`mt-4 text-center font-medium ${
                    message.startsWith("✅")
                      ? "text-green-400"
                      : message.startsWith("⚠️")
                      ? "text-yellow-400"
                      : "text-red-400"
                  }`}
                >
                  {message}
                </p>
              )}
            </div>
          </div>,
          document.body // ✅ render modal at root level
        )}
    </div>
  );
};

export default CreateUser;
