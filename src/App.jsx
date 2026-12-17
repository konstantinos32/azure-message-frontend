import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/message`)
      .then((response) => response.json())
      .then((data) => setMessage(data.message))
      .catch(() => setMessage("Could not connect to the API."));
  }, []);

  return (
    <div>
      <h1>Azure Full-Stack Demo</h1>
      <p>{message}</p>
    </div>
  );
}

export default App;