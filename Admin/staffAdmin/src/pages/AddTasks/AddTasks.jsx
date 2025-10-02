import React, { useEffect, useState } from 'react'
import './AddTasks.css';
import { addTask } from '../../services/taskService';
import { toast } from 'react-toastify';
import { getEmployee } from '../../services/emplService';
const AddTasks = () => {
    const[employee, setEmployee] = useState([]);
    const[task, setTask]=useState({
       employee: '',
        title: '',
        status: '',
        description: '',
        dueDate: ''
    });
    const onChangeHandler = (event) => {
        const name=event.target.name;
        const value=event.target.value;
     setTask(task =>({...task, [name]:value}));
    }
    const onSubmitHandler = async (event) => {
        event.preventDefault();
        try {
           await addTask(task, task.employee);
           toast.success('Task Added Successfully');
           setTask({
          employee: '',  
        title: '',
        status: '',
        description: '',
        dueDate: ''
           })
        } catch (error) {
           toast.error('Error while task adding'); 
        }
    }
    useEffect(() =>{
        const getEmployeeForTasks = async () => {
try {
    
       const response= await getEmployee();
       setEmployee(response);
    }
 catch(error) {
    console.log("error while fetching employess for tasks", error);
}
        };
getEmployeeForTasks();
    }, []);




  return (
    <div className="d-flex justify-content-center align-items-center form-wrapper">
      <div className="card shadow-lg border-0">
        <div className="card-body p-5">
          <h3 className="card-title text-center mb-4 fw-bold text-primary">
            Add Task
          </h3>

          <form id="registrationForm" onSubmit={onSubmitHandler} >
            <div className="row g-3">
                <div className="col-md-6">
  <label htmlFor="employees" className="form-label fw-semibold">
    Assign To
  </label>
  <select
    id="employee"
    name="employee"
    className="form-select"
    value={task.employee}
    onChange={onChangeHandler}
    required
  >
    <option value="">Select Employee</option>
    {employee.map((emp, index) => (
      <option key={index} value={emp.id}>
        {emp.name}
      </option>
    ))}
  </select>
</div>
          
              <div className="col-md-6">
                <label htmlFor="taskName" className="form-label fw-semibold">
                  Task Title
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="taskName"
                  name="title"
                  placeholder="Enter Task Name"
                  onChange={onChangeHandler} 
                  value={task.title}
                  required
                  
                />
              </div>

             
<div className="col-md-6">
  <label htmlFor="status" className="form-label fw-semibold">
    Status
  </label>
  <select
    id="status"
    name="status"
    className="form-select"
    value={task.status}
    onChange={onChangeHandler}
    required
  >
    <option value="">Select Status</option>
    <option value="Overdue">Overdue</option>
    <option value="Pending">Pending</option>
    <option value="Completed">Completed</option>
   
  </select>
</div>
              

            
              <div className="col-md-6">
                <label htmlFor="duedate" className="form-label fw-semibold">
                 Due Date
                </label>
                <input type="date" className="form-control" id="duedate" name="dueDate" required onChange={onChangeHandler} value={task.dueDate}  />
              </div>


{/* Email */}
              <div className="col-md-6">
                <label htmlFor="description" className="form-label fw-semibold">
                 Description
                </label>
                <textarea
                  type="text"
                  className="form-control"
                  id="description"
                  rows="3"
                  name="description"
                  placeholder="Enter Description"
                  onChange={onChangeHandler}
                  value={task.description}
                  required
                  
                />
              </div>
              </div>

            {/* Submit */}
            <div className="text-center mt-4">
              <button type="submit" className="btn btn-gradient btn-lg w-100">
                Assign task
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default AddTasks;