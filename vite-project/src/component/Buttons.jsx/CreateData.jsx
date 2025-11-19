import React, { useEffect, useState } from "react";
import axios from "axios";
import { useSelector, useDispatch } from "react-redux";
import { createPortal } from "react-dom";
import { addPost } from "../../app/serivce/dataSclice";
import { Plus } from "lucide-react"; // nice plus icon

const CreateData = () => {
  const { allPosts } = useSelector((state) => state.getAllData);
  const [uniqueUserIds, setUniqueUserIds] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    userId: "",
    title: "",
    body: "",
  });
  const dispatch = useDispatch();

  // ✅ Load unique users properly
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get("http://localhost:3000/user/getAllUser");
        console.log(res.data.data, "for getting user id's")
        // Assuming backend returns an array of users like [{id:1,name:"Sudharsan"}]
        const ids = [...new Set(res.data.data.map((user) => user.id))];
        setUniqueUserIds(ids);
      } catch (err) {
        console.error("Error loading users:", err);
      }
    };
    fetchUsers();
  }, [allPosts]);

  // ✅ Handle input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ Create Post
  const handleCreate = async () => {
    if (!formData.userId || !formData.title.trim() || !formData.body.trim()) {
      alert("⚠️ Please fill all fields!");
      return;
    }

    try {
      const res = await axios.post("http://localhost:3000/data/postData", {
        id: Number(formData.userId),
        title: formData.title,
        body: formData.body,
      });

      const newPost = res.data?.data || {
        id: Math.floor(Math.random() * 100000),
        userId: Number(formData.userId),
        title: formData.title,
        body: formData.body,
      };

      dispatch(addPost(newPost));

      alert("✅ Post created successfully!");
      setShowModal(false);
      setFormData({ userId: "", title: "", body: "" });
    } catch (error) {
      console.error("❌ Failed to create:", error);
      alert("❌ Failed to create data.");
    }
  };

  return (
    <div className="relative">
      {/* Create Button */}
      <button
        onClick={() => setShowModal(true)}
        className="flex items-center justify-center w-12 h-12 rounded-full bg-pink-500 hover:bg-pink-600 text-white shadow-md hover:scale-105 transition-all"
        title="Create New Post"
      >
        <Plus size={24} />
      </button>

      {/* Modal */}
      {showModal &&
        createPortal(
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
            <div className="relative bg-gradient-to-br from-gray-900 via-black to-gray-950 border border-pink-300/30 shadow-2xl rounded-2xl p-6 w-full max-w-md text-white flex flex-col animate-fadeIn">
              {/* Close button */}
              <button
                onClick={() => setShowModal(false)}
                className="absolute top-3 right-4 text-pink-400 hover:text-pink-500 text-3xl font-bold"
              >
                &times;
              </button>

              <h2 className="text-2xl font-bold mb-6 text-center text-pink-400">
                📝 Create New Post
              </h2>

              {/* User Dropdown */}
              <label className="block mb-2 font-medium">Select User ID:</label>
              <select
                name="userId"
                value={formData.userId}
                onChange={handleChange}
                className="bg-gray-800 border border-pink-300/30 rounded-md p-2 w-full mb-3 text-white"
              >
                <option value="">-- Select User --</option>
                {uniqueUserIds.map((id) => (
                  <option key={id} value={id}>
                    {id}
                  </option>
                ))}
              </select>

              {/* Title */}
              <label className="block mb-2 font-medium">Title:</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="bg-gray-800 border border-pink-300/30 rounded-md p-2 w-full mb-3 text-white placeholder-gray-400"
                placeholder="Enter title"
              />

              {/* Body */}
              <label className="block mb-2 font-medium">Body:</label>
              <textarea
                name="body"
                value={formData.body}
                onChange={handleChange}
                className="bg-gray-800 border border-pink-300/30 rounded-md p-2 w-full mb-4 h-24 text-white placeholder-gray-400 resize-none"
                placeholder="Enter body content"
              />

              <div className="flex justify-end gap-3">
                <button
                  className="bg-gray-700 text-white px-4 py-2 rounded-md hover:bg-gray-600 transition-all"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
                <button
                  className="bg-pink-500 text-white px-4 py-2 rounded-md hover:bg-pink-600 transition-all"
                  onClick={handleCreate}
                >
                  Create
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};

export default CreateData;
