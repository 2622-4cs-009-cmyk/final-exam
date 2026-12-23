import { useState, useEffect } from "react";
import { getItems } from "./api.js";

// TODO: build your app here. Copy the pattern from the Step-by-Step Guide, Part 4:
// App.jsx (state + actions), components/ (Header, Filters, Form, List, Card).
export default function App() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    getItems().then(setItems).catch((e) => setError("Could not load: " + e.message));
  }, []);

  return (
    <div className="page">
      <h1>My Final Exam App</h1>
      {error && <p className="error">{error}</p>}
      <pre>{JSON.stringify(items, null, 2)}</pre>
    </div>
  );
}
