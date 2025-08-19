import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./Login.jsx";
import Dashboard from "./Dashboard.jsx";
import UseContextClass from "./UseContextClass.jsx";
import Header from "./Header.jsx";
import Animation from "./Animation.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <UseContextClass>
      <BrowserRouter>
      <Header/>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/animation" element={<Animation/>} />
        </Routes>
      </BrowserRouter>
    </UseContextClass>
  </StrictMode>
);
