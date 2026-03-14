import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App.jsx";
import PlayerJoin from "./components/PlayerJoin.jsx";
import HostQuizCreation from "./components/HostQuizCreation.jsx";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<PlayerJoin />} />
          <Route path="host/create" element={<HostQuizCreation />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);
