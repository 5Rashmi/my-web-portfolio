import React, { useEffect, useState } from "react";
import WindowWrapper from "./WindowWrapper";
import type { WindowProps } from "../../types/windowProps";
import { showErrorToast, showSuccessToast } from "../toast/CustomToast";
import axios from "axios";
import getUserId from "../../utils/userId";

const LikeWindow: React.FC<WindowProps> = ({ onClose }) => {
  const [count, setCount] = useState(0);
  const [comment, setComment] = useState("");
  const [name, setName] = useState(() => localStorage.getItem("user-name") || "");
  const BASE_URL = import.meta.env.VITE_BASE_URL;

  const fetchLikes = async () => {
    const res = await axios.get(`${BASE_URL}/api/like`);
    setCount(res.data.count);
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
    localStorage.setItem("user-name", e.target.value);
  };

  const handleLike = async () => {
    const userId = getUserId();

    try {
      const res = await axios.post(`${BASE_URL}/api/like`, { userId, name });
      setCount(res.data.count);
    } catch (error) {
      showErrorToast("Couldn't save your like. Please try again.");
      console.error(error);
    }
  };

  const handleComment = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!comment.trim()) return;

    try {
      await axios.post(`${BASE_URL}/api/comment`, {
        message: comment,
        name,
        userId: getUserId(),
      });
      setComment("");
      showSuccessToast("Thanks for your suggestion.");
    } catch (error) {
      showErrorToast("Error submitting suggestion. Please try again.");
      console.error(error);
    }
  };

  useEffect(() => {
    fetchLikes();
  }, []);

  return (
    <WindowWrapper title="Like" onClose={onClose}>
      <div className="p-4 space-y-4 text-white">
        <p className="text-sm text-gray-300 mb-3">
          If you like my portfolio, give it a like ❤️
        </p>
        <input
          type="text"
          value={name}
          onChange={handleNameChange}
          placeholder="Your name (optional)"
          aria-label="Your name (optional)"
          maxLength={50}
          className="w-full p-2 bg-gray-800 border border-gray-600 rounded"
        />
        <button
          onClick={handleLike}
          className="flex items-center gap-2 bg-gradient-to-r from-pink-500 to-red-500 text-white px-5 py-2.5 rounded-full shadow-lg transition-transform transform hover:scale-105 hover:from-pink-600 hover:to-red-600"
        >
          <span className="text-lg">❤️</span>
          <span className="font-medium">Like ({count})</span>
        </button>

        <form onSubmit={handleComment} className="flex flex-col gap-2">
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Any suggestions or feedback?"
            className="p-2 bg-gray-800 border border-gray-600 rounded resize-none"
            rows={3}
          />
          <button
            type="submit"
            className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white px-6 py-2 rounded-full shadow-md hover:shadow-lg transition duration-300 ease-in-out font-semibold tracking-wide mt-3"
          >
            💡 Submit Suggestion
          </button>
        </form>
      </div>
    </WindowWrapper>
  );
};

export default LikeWindow;
