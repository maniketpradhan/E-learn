import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Courses from "./pages/Courses";
import Purchases from "./pages/Purchases";
import { useEffect, useState } from "react";
import Slider from "./components/Slider";
import Chatbot from "./pages/Chatbot";
import CourseDetail from "./pages/CourseDetail";

function App() {
  const [user, setUser] = useState(null);
  const [open, setOpen] = useState(false); // 👈 dropdown state

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);
  }, []);

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
    setOpen(false);
  };

  return (
    <BrowserRouter>
      <div className="navbar">
        <h2>E-Learning</h2>

        <div>
          <Link to="/">Courses</Link>
          <Link to="/purchases">Purchased</Link>
          <Link to="/chat">Doubt Clearing</Link>
        </div>

        {/* USER SECTION */}
        <div style={{ position: "relative" }}>
          {user ? (
            <>
              {/* clickable username */}
              <span
                style={{ cursor: "pointer", fontWeight: "bold" }}
                onClick={() => setOpen(!open)}
              >
                 {user.name}
              </span>

              {/* DROPDOWN */}
              {open && (
                <div className="dropdown">
                  <p><b>Name:</b> {user.name}</p>

                  {/* if email exists */}
                  {user.email && <p><b>Email:</b> {user.email}</p>}

                  <button onClick={logout}>Logout</button>
                </div>
              )}
            </>
          ) : (
            <span>Not Logged In</span>
          )}
        </div>
      </div>

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Slider />
              <Courses />
            </>
          }
        />
        <Route path="/purchases" element={<Purchases />} />
        <Route path="/course/:id" element={<CourseDetail />} />
        <Route path="/chat" element={<Chatbot />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;