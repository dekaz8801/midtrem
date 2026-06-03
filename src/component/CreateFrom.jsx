import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router";

export default function CreateFrom() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const handleCreateNote = async () => {
    const res = await axios.post(
      `https://nest-js-basic-api.onrender.com/users/9fee7489-d524-42d7-ab6d-9d29742fbb95/notes`,
      { title: title, content: content },
    );
    console.log("res", res);
    // clear data
    setTitle("");
    setContent("");
  };

  const mutation = useMutation({
    mutationFn: handleCreateNote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes"] });
      //   navigate("/");
    },
  });

  const handleSummit = (e) => {
    e.preventDefault();
    if (title.trim() === "") return;

    navigate("/");
  };
  return (
    <form
      onSubmit={handleSummit}
      className="flex flex-col items-center border "
    >
      <div className="mx-auto max-w-3xl space-y-6 border m-4 p-4">
        <div className="bg-gray-200">
          <h1>New note</h1>
          <p>Fill in the required fields for this note.</p>
        </div>
        <div className="form-section-grid">
          <div>
            <h1>Note content</h1>
            <p>Use a clear title and add the detail you want to keep.</p>
            <h2>title (หัวข้อ) *</h2>
            <input
              type="text"
              className="border"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
            <p>content (เนื้อหา) *</p>
            <input
              type="text"
              id="content"
              name="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
          </div>
          <div className="flex justify-between">
            <Link
              to="/"
              className="bg-green-700 p-3 m-3 rounded-2xl hover:bg-green-900 text-white"
            >
              {" "}
              Back
            </Link>

            <button
              type="submit"
              onClick={() => mutation.mutate()}
              className="bg-green-700 p-3 m-3 rounded-2xl hover:bg-green-900 text-white"
            >
              Create Note
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}
