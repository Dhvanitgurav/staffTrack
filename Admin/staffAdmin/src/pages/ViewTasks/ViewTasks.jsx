import React, { useEffect, useState } from 'react'
import './ViewTasks.css';
import { getEmployeeTask } from '../../services/taskService';
import { toast } from 'react-toastify';
const ViewTasks = () => {

 const[taskList, setTaskList]=useState([]);

 const fetchTaskList = async () => {
  try {
    const response=await getEmployeeTask();
    setTaskList(response);
    
  } catch (error) {
    toast.error('error while fetching tasks');
  }
 }

 useEffect(() => {
fetchTaskList();
 }, []);

  return (
    <div className="container-fluid parent py-4">
  <div className="card shadow-sm">
    <div className="card-body">
      <table className="table table-bordered table-hover w-100">
        <thead className="table-light">
          <tr>
            <th>Employee Id</th>
            <th>Employee Name</th>
            <th>Title</th>
            <th>Description</th>
            <th>Status</th>
            <th>Due Date</th>
          </tr>
        </thead>
        <tbody>
            {taskList.length>0 ? (
                taskList.map((item, index) => (
            <tr key={index}>
              <td>{item.employeeId}</td>
              <td>{item.employeeName}</td>
             <td>{item.title}</td> 
<td>{item.description}</td>
              <td>{item.status}</td>
              <td>{item.dueDate}</td>
              
            </tr>
          ))
            ) :  ( <tr>
                  <td colSpan="8" className="text-center text-muted">
                    No Tasks found
                  </td>
                  </tr>)}
          
        </tbody>
      </table>
    </div>
  </div>
</div>
  )
}

export default ViewTasks;