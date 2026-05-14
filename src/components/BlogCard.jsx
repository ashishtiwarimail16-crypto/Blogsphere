import React, { useState } from "react";
import { Heart, MessageCircle } from "lucide-react";
import CommentSection from "./CommentSection";

function BlogCard({ blog }) {
  const [likes, setLikes] = useState(0);
  const [showComments, setShowComments] = useState(false);

  return (
    <div className="bg-slate-800 rounded-3xl overflow-hidden shadow-lg hover:scale-105 transition duration-300">
      <img
        src={blog.image}
        alt={blog.title}
        className="h-56 w-full object-cover"
      />

      <div className="p-5">
        <span className="bg-cyan-500 px-3 py-1 rounded-full text-sm">
          {blog.category}
        </span>

        <h2 className="text-2xl font-bold mt-4">{blog.title}</h2>

        <p className="text-gray-300 mt-3">{blog.description}</p>

        <div className="flex gap-6 mt-6">
          <button
            onClick={() => setLikes(likes + 1)}
            className="flex items-center gap-2 hover:text-red-400"
          >
            <Heart /> {likes}
          </button>

          <button
            onClick={() => setShowComments(!showComments)}
            className="flex items-center gap-2 hover:text-cyan-400"
          >
            <MessageCircle /> Comments
          </button>
        </div>

        {showComments && <CommentSection />}
      </div>
    </div>
  );
}

export default BlogCard;