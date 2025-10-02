// Sidebar.js
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Sidebar.css';
   import { ChevronLeft, ChevronRight, Menu } from "lucide-react";

const Sidebar = () => {
  const [open, setOpen] = useState(true);
  const [active, setActive] = useState("dashboard");

  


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
  to="/"
  className={`sidebar-link  text-decoration-none p-3 d-flex align-items-center ${
    active === "dashboard" ? "active" : ""
  }`}
  onClick={() => setActive("dashboard")}
>
  <i className="bi bi-speedometer2 me-2"></i>
  <span className="hide-on-collapse ">Dashboard</span>
</Link>

<Link
  to="/add"
  className={`sidebar-link  text-decoration-none p-3 d-flex align-items-center ${
    active === "addEmployee" ? "active" : ""
  }`}
  onClick={() => setActive("addEmployee")}
>
  <i className="bi bi-person-plus me-2"></i>
  <span className="hide-on-collapse fw-bold">Add Employee</span>
</Link>

<Link
  to="/list"
  className={`sidebar-link text-decoration-none p-3 d-flex align-items-center ${
    active === "viewEmployee" ? "active" : ""
  }`}
  onClick={() => setActive("viewEmployee")}
>
  <i className="bi bi-people me-2"></i>
  <span className="hide-on-collapse fw-bold">View Employee</span>
</Link>

<Link
  to="/addTasks"
  className={`sidebar-link  text-decoration-none p-3 d-flex align-items-center ${
    active === "addTasks" ? "active" : ""
  }`}
  onClick={() => setActive("addTasks")}
>
  <i className="bi bi-plus-square me-2"></i>
  <span className="hide-on-collapse fw-bold">Add Tasks</span>
</Link>

<Link
  to="/viewTasks"
  className={`sidebar-link  text-decoration-none p-3 d-flex align-items-center ${
    active === "viewTasks" ? "active" : ""
  }`}
  onClick={() => setActive("viewTasks")}
>
  <i className="bi bi-card-checklist me-2"></i>
  <span className="hide-on-collapse fw-bold">View Tasks</span>
</Link>
</div>

<div className="profile-section mt-auto p-4">
  <div className="d-flex align-items-center">
    <img src="https://randomuser.me/api/portraits/women/70.jpg" style={{ height:
    "50px" }} className="rounded-circle" alt="Profile" />
    <div className="ms-3 profile-info">
      <h6 className="text-white mb-0">
        Admin
      </h6>
    </div>
  </div>
</div>
</nav>
  );
};

export default Sidebar;
