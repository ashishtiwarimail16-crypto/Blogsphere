import React, { useState } from "react";

function CommentSection() {
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([]);

  const addComment = () => {
    if (comment.trim() === "") return;

    setComments([...comments, comment]);
    setComment("");
  };

  return (
    <div className="mt-4">
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Write comment..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className="flex-1 px-4 py-2 rounded-lg bg-slate-700 outline-none"
        />

        <button
          onClick={addComment}
          className="bg-cyan-500 px-4 py-2 rounded-lg hover:bg-cyan-600"
        >
          Post
        </button>
      </div>

      <div className="mt-4 space-y-2">
        {comments.map((item, index) => (
          <div
            key={index}
            className="bg-slate-700 px-4 py-2 rounded-lg"
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

export default CommentSection;