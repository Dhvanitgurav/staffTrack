import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { ToastContainer, toast } from 'react-toastify';

import "bootstrap-icons/font/bootstrap-icons.css";
import Navbar from "./components/navbar/Navbar";
import './App.css';
import Home from "./pages/Home/Home";
import Sidebar from "./components/sidebar/Sidebar";
import Tasks from "./pages/tasks/Tasks";
import Profile from "./pages/Profile/Profile";
function App() {
  return (
 <>
      <div className="d-flex">
      <Navbar/>
      <Sidebar/>
        <ToastContainer position="top-right" autoClose={3000} />
        <main className="main-content" style={{flex: 1}}>
          <Routes>
             <Route path="/" element={<Navigate to="/home/7" />} />
           <Route path="/home/:id" element={<Home/>}/>
            <Route path="/tasks" element={<Navigate to="/tasks/7" />} />
            <Route path="/tasks/:id" element={<Tasks/>}/>
            <Route path="/profile" element={<Navigate to="/profile/7" />} />
             <Route path="/profile/:id" element={<Profile/>}/>
          </Routes>
        </main>
      </div>
</>
  );
}

export default App;
