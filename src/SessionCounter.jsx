import { useState } from "react";

function SessionCounter() {
  const [studyCount, setStudyCount] = useState(0);

  function handleAdd() {
    setStudyCount((c) => c + 1);
  }
  function handleSubs() {
    if (studyCount === 0) return;
    setStudyCount((c) => c - 1);
  }
  return (
    <div>
      <h2>Jumlah sesi belajar kamu:</h2>
      <p>{studyCount}</p>
      <div className="btn-counter">
        <button onClick={handleSubs}>-</button>
        <button onClick={handleAdd}>+</button>
      </div>
    </div>
  );
}

export default SessionCounter;
