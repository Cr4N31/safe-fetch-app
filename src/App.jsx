import { useState } from "react";
import FetchData from "./components/FetchData";

function App() {
  const [showFetch, setShowFetch] = useState(true);

  return (
    <div>
      <button onClick={() => setShowFetch(prev => !prev)}>
        {showFetch ? "Hide Fetch Component" : "Show Fetch Component"}
      </button>
      {showFetch && <FetchData />}
    </div>
  );
}

export default App;
