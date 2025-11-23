import React from "react";
import { createRoot } from "react-dom/client";

function App() {
  const [msg, setMsg] = React.useState("Loading...");
  React.useEffect(() => {
    fetch("/api/hello/")
      .then(r => r.json())
      .then(d => setMsg(d.greeting))
      .catch(() => setMsg("Could not reach API"));
  }, []);
  return <div style={{fontFamily:'sans-serif', padding:20}}>
    <h1>Sample Frontend</h1>
    <p>API says: <strong>{msg}</strong></p>
  </div>;
}

createRoot(document.getElementById("root")).render(<App />);
