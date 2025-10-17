import React from "react";
import {Route, Routes, useLocation} from "react-router-dom";
import Login from "./Pages/Login/Login";
import Home from "./Pages/Home/Home";
import MyProfile from "./Pages/MyProfile/MyProfile";
import Navbar from "./Components/Navbar/Navbar";

function App() {
  const location = useLocation();

  // hide Navbar on the login page (path "/")
  const showNavbar = location.pathname !== "/";

  return (
    <>
      {showNavbar && <Navbar />}
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/profile" element={<MyProfile />} />
      </Routes>
    </>
  );
}

export default App;
