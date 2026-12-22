import Header from "./Header";
import SessionCounter from "./SessionCounter";

function App() {
  return (
    <div>
      <Header
        title="Study Tracker dari Header"
        subtitle="Untuk Mencatat progress belajar"
      />
      <SessionCounter />
    </div>
  );
}

export default App;
