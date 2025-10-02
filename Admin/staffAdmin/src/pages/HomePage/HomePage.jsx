import React, { useEffect, useState } from 'react'
import './HomePage.css';
import { getDashboard } from '../../services/dashboard';
import { toast } from 'react-toastify';
  import { Pie, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
} from "chart.js";

import { getEmployeeTask } from '../../services/taskService';
const HomePage = () => {
const[dashboard, setDashboard] = useState({});
const[employeeTask, setEmployeeTask] = useState([]);


ChartJS.register(Title, Tooltip, Legend, ArcElement, BarElement, CategoryScale, LinearScale);

  

const fetchDashDetails = async () => {
    try {
        const response=await getDashboard();
        setDashboard(response);
        
    } catch (error) {
    toast.error('error while fetching details');
    }
}
const fetchEmployeeTask = async () => {
  try {
    const response=await getEmployeeTask();
    setEmployeeTask(response);
  } catch (error) {
    toast.error('Error in fetching tasks');
  }
}
const employeeTaskCounts = employeeTask?.reduce((acc, task) => {
  const name = task.employeeName || "Unknown";
  acc[name] = (acc[name] || 0) + 1;
  return acc;
}, {});
const pieData = {
    labels: ["Pending", "Completed"],
    datasets: [
      {
        data: [dashboard.pendingTasks, dashboard.completedTasks], 
        backgroundColor: ["#f39c12", "#2ecc71"],
        borderWidth: 1,
      },
    ],
  };
    const barData = {
   
    labels: Object.keys(employeeTaskCounts),
    datasets: [
      {
        label: "Tasks",
        data: Object.values(employeeTaskCounts), 
        backgroundColor: "#3498db",
      },
    ],
  };
  console.log(Object.keys(employeeTaskCounts));
  console.log(Object.values(employeeTaskCounts));

useEffect(() =>{
  fetchEmployeeTask();
fetchDashDetails();

}, []);
  return (
<div className="container-fluid mt-4">
      <h2 className="mb-4 fw-bold text-center">Dashboard</h2>
      <div className="row g-3">
        <div className="col-md-3 col-sm-6">
          <div className="card text-bg-primary shadow-sm h-100">
            <div className="card-body text-center d-flex flex-column justify-content-center align-items-center">
              <h5>Total Employees</h5>
              <h2>{dashboard.totalEmployees}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-3 col-sm-6">
          <div className="card text-bg-success shadow-sm h-100">
            <div className="card-body text-center d-flex flex-column justify-content-center align-items-center">
              <h5>Total Tasks</h5>
              <h2>{dashboard.totalTasks}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-3 col-sm-6">
          <div className="card text-bg-warning shadow-sm h-100">
            <div className="card-body text-center d-flex flex-column justify-content-center align-items-center">
              <h5>Pending Tasks</h5>
              <h2>{dashboard.pendingTasks}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-3 col-sm-6">
          <div className="card text-bg-info shadow-sm h-100">
            <div className="card-body text-center d-flex flex-column justify-content-center align-items-center">
              <h5>Completed Tasks</h5>
              <h2>{dashboard.completedTasks}</h2>
            </div>
          </div>
        </div>
      </div>

     <div className="container mt-4">
      <h3 className="mb-4 fw-bold">Dashboard Charts</h3>

      <div className="row">

        <div className="col-md-6">
          <div className="card p-3 shadow">
            <h5 className="text-center">Pending vs Completed</h5>
            <Pie data={pieData} />
          </div>
        </div>

      
        <div className="col-md-6">
          <div className="card p-3 shadow">
            <h5 className="text-center">Employees vs Tasks</h5>
            <Bar data={barData} />
          </div>
        </div>
      </div>
    </div>
    </div>

  )
}

export default HomePage;