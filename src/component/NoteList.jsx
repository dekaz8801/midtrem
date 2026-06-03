import axios from "axios";

import { useQuery } from "@tanstack/react-query";
import NoteItem from "./Notetem";

export default function NoteList() {
  const query = useQuery({
    queryKey: ["notes"],
    queryFn: () =>
      axios
        .get(
          "https://nest-js-basic-api.onrender.com/users/9fee7489-d524-42d7-ab6d-9d29742fbb95/notes",
        )
        .then((res) => res.data.data.items),
    staleTime: 10000,
  });
  if (query.isLoading) {
    return <div>Loading....</div>;
  }

  if (query.isError) {
    return <div>Load Error: {query.error.message}</div>;
  }
  // console.log(query.data);
  // console.log(query);
  const result = query.data;

  console.log(result);
  return (
    <div>
      {result.map((t) => (
        <NoteItem key={t.id} {...t} />
      ))}
    </div>
  );
}
