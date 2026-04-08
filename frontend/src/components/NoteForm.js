import React, { useState } from "react";

export default function NoteForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const [error, setError] = useState("");

  const submit = (e) => {
    e.preventDefault();

    // Validation
    if (!title.trim()) {
      setError("Title is required");
      return;
    }

    setError("");

  //   const tagArray = tags
  // .split(/[,\s]+/)
  // .map(t => t.trim())
  // .filter(t => t !== "");
const tagArray = [...new Set(
  tags
    .split(/[,\s]+/)
    .map(tag => tag.trim().toLowerCase())
    .filter(tag => tag)
)];
    onAdd({
      title,
      content,
      tags: tagArray,
    });

    setTitle("");
    setContent("");
    setTags("");
  };

  return (
    <form onSubmit={submit} className="bg-white p-6 rounded-lg shadow mb-6">
      {error && <p className="text-red-500 mb-2">{error}</p>}

      <input
        className="w-full border p-2 rounded mb-3"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        className="w-full border p-2 rounded mb-3"
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <input
        className="w-full border p-2 rounded mb-3"
        placeholder="tags (comma separated"
        value={tags}
        onChange={(e) => setTags(e.target.value)}
      />

      <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
        Add Note
      </button>
    </form>
  );
}
