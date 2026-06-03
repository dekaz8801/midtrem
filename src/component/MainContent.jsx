import { Link } from "react-router";

export default function MainContent() {
  return (
    <div className=" flex justify-between m-4 p-5  rounded-2xl ">
      <div>
        <h2>Token CRUD example</h2>
        <h1>Notes</h1>
        <p className=" ">Search, create, update, and delete notes.</p>
      </div>
      <div className="flex items-center">
        <Link
          to="/create"
          className="bg-green-700 p-3 m-3 rounded-2xl hover:bg-green-900 text-white"
        >
          + Create Note
        </Link>
      </div>
    </div>
  );
}
