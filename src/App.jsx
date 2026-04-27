import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginForm from "./LoginForm";
import Details from "./Details";

function App() {
  const [user, setUser] = useState(null);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginForm setUser={setUser} />} />
        <Route path="/details" element={<Details user={user} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;