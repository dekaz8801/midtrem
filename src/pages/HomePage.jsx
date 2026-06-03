import Header from "../component/Header";
import MainContent from "../component/MainContent";
import NoteList from "../component/NoteList";

export default function HomePage() {
  return (
    <div className=" m-20 pb-15">
      <div>
        <Header />
        <MainContent />
        <NoteList />
      </div>
    </div>
  );
}
