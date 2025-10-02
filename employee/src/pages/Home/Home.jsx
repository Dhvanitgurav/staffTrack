import React, { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { getEmployee } from "../../services/employeeService";
import { toast } from "react-toastify";
import "./Home.css";

const Home = () => {
  const { id } = useParams();
  const [employee, setEmployee] = useState({});
  const fetchEmployee = async (id) => {
    try {
      const response = await getEmployee(id);
      setEmployee(response);
    } catch (error) {
      toast.error("Error fetching employee");
    }
  };

  useEffect(() => {
    fetchEmployee(id);
  }, []);

  return (
    <div className="empl-card home-bg text-center d-flex flex-column align-items-center justify-content-start mt-5">
  <div className="card shadow-sm">
    <h2>Welcome, {employee.name}!</h2>
    <p>Here’s a quick overview of your tasks and profile.</p>
  </div>

  <div className="card shadow-sm">
    <h5>Manage Your Tasks</h5>
    <p>Click below to view and update your assigned tasks.</p>
    <Link to="/tasks" className="btn btn-primary mt-3">Go to Tasks</Link>
  </div>
</div>
  );
};

export default Home;
