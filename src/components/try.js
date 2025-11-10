
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import UserLogin from "./components/UserLogin";
import Admin from "./components/Admin";
import UserRegister from "./components/UserRegister";
import ViewPlant from "./components/ViewPlant";
import AdminDashboard from "./components/AdminDashboard"; 


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/user-login" element={<UserLogin />} />
        <Route path="/admin-login" element={<Admin/>} />
        <Route path="/User-Register" element={<UserRegister/>}/>
        {/* <Route path="/View-Plant" element={<ViewPlant/>}/> */}
        {/* <Route path="/Admin-Register" element={<AdminReg/>}/> */}
        <Route path="/View-Plant" element={<ViewPlant/>}/>
        <Route path="/Admin-Dashboard" element={<AdminDashboard/>}/>
      </Routes>
    </Router>
  );
}

export default App;