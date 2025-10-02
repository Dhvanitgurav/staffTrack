
import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Sidebar.css';
   import { ChevronLeft, ChevronRight, Menu } from "lucide-react";
import { getEmployee } from '../../services/employeeService';
const Sidebar = () => {
  const [open, setOpen] = useState(true);
  const location=useLocation();
  const [active, setActive] = useState("dashboard");
  useEffect(() => {
if(location.pathname.startsWith("/tasks")){
  setActive("tasks");
}
  }, [location.pathname]);
    
  return (
    <nav
      className={`sidebar d-flex flex-column flex-shrink-0 position-fixed ${
        open ? "expanded" : "collapsed"
      }`}
    >
       <button
  className="btn btn-sm btn-dark rounded-end-0"
  style={{ position: "absolute", top: "10px", right: "-15px" }}
  onClick={() => setOpen(!open)}
>
  {open ? <ChevronLeft size={24} /> : <ChevronRight size={24} />}
</button>


    
      <div className="p-4">
        <h4 className="logo-text fw-bold mb-0">StaffTrack</h4>
      </div>

      <div className="nav flex-column">
<Link
  to="/home/7"
  className={`sidebar-link fw-bold  text-decoration-none p-3 d-flex align-items-center ${
    active === "dashboard" ? "active" : ""
  }`}
  onClick={() => setActive("dashboard")}
>
  <i className="bi bi-house  me-2"></i>
  <span className="hide-on-collapse ">Home</span>
</Link>

<Link
  to="/tasks/7"
  className={`sidebar-link fw-bold  text-decoration-none p-3 d-flex align-items-center ${
    active === "tasks" ? "active" : ""
  }`}
  onClick={() => setActive("tasks")}
>
  <i className="bi bi-house me-2"></i>
  <span className="hide-on-collapse ">Tasks</span>
</Link>
<Link
  to="/profile/7"
  className={`sidebar-link fw-bold  text-decoration-none p-3 d-flex align-items-center ${
    active === "profile" ? "active" : ""
  }`}
  onClick={() => setActive("profile")}
>
  <i className="bi bi-house me-2"></i>
  <span className="hide-on-collapse ">Profile</span>
</Link>









</div>

<div className="profile-section mt-auto p-4">
  <div className="d-flex align-items-center">
    <img src="https://randomuser.me/api/portraits/women/70.jpg" style={{ height:
    "50px" }} className="rounded-circle" alt="Profile" />
    <div className="ms-3 profile-info">
      <h6 className="text-white mb-0">
      Employee
      </h6>
    </div>
  </div>
</div>
</nav>
  );
};

export default Sidebar;
