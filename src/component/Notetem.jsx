export default function NoteItem({ id, title, content, updatedAt }) {
  return (
    <div className="border   m-4">
      <div key={id} className="border p-3">
        <div className="flex justify-between">
          <div>
            <h2>Note</h2>
          </div>
          <div className="flex gap-4">
            <button>Edit</button>
            <button>Delete</button>
          </div>
        </div>
        <h1>Title: {title} </h1>
        <p>Content: {content}</p>
        <p>Date: {updatedAt}</p>
      </div>
    </div>
  );
}
