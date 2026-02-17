import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./components/Login";
import Voting from "./components/Voting";
import Results from "./components/Results";
import Navbar from "./components/Navbar";

function App() {
  const [user, setUser] = useState(null);

  return (
    <Router>
      {user ? (
        <>
          <Navbar />
          <Routes>
            <Route path="/voting" element={<Voting user={user} />} />
            <Route path="/results" element={<Results user={user} />} />
            <Route path="*" element={<Navigate to="/voting" />} />
          </Routes>
        </>
      ) : (
        <Login setUser={setUser} />
      )}
    </Router>
  );
}

export default App;