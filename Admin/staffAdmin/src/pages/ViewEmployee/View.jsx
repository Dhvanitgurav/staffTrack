import React, { useEffect, useState } from 'react'
import './View.css';
import { deleteEmployee, getEmployee } from '../../services/emplService';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';
const View = () => {
    const [list, setList] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const fetchEmployee = async () =>{
        try {
             const response=await getEmployee();
             setList(response);
        } catch (error) {
            toast.error('error while fetching employee');
        }
       
    }
    const removeEmployee = async (id) =>{
        try {
           const response= await deleteEmployee(id);
           if(response){
            toast.success('employee removed');
            fetchEmployee();
           }
           else{
  toast.error('Error occured while removing the employee');
}
        } catch (error) {
            toast.error('error while removing employee');
        }
    }

useEffect(() => {
fetchEmployee();
}, [])

const filteredEmployees =list.filter((item) => 
item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
item.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
item.department.toLowerCase().includes(searchTerm.toLowerCase())
);
  



return (
    <div className="container-fluid parent py-4">
  
  <div className="d-flex justify-content-end mb-3">
    <div className="input-group" style={{ maxWidth: "300px" }}>
      <input
        type="search"
        id="form1"
        className="form-control"
        value={searchTerm}
        placeholder="Search employee..."
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <button type="button" className="btn btn-primary">
        <i className="bi bi-search"></i>
      </button>
    </div>
  </div>


  <div className="card shadow-sm">
    <div className="card-body">
      <table className="table table-bordered table-hover w-100">
        <thead className="table-light">
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>DOB</th>
            <th>Department</th>
            <th>Salary</th>
            <th>Location</th>
            <th>Delete</th>
            <th>Edit</th>
          </tr>
        </thead>
        <tbody>
            {filteredEmployees.length>0 ? (
                filteredEmployees.map((item, index) => (
            <tr key={index}>
              <td>{item.name}</td>
              <td>{item.email}</td>
              <td>{item.dob}</td>
              <td>{item.department}</td>
              <td>{item.salary}</td>
              <td>{item.location}</td>
              <td className="text-danger">
                <i
                  className="bi bi-trash-fill"
                  style={{ cursor: "pointer" }}
                  onClick={() => removeEmployee(item.id)}
                ></i>
              </td>
              <td>
                <Link to={`/edit/${item.id}`}>
                  <i className="bi bi-pencil-square"></i>
                </Link>
              </td>
            </tr>
          ))
            ) :  ( <tr>
                  <td colSpan="8" className="text-center text-muted">
                    No employees found
                  </td>
                  </tr>)}
          
        </tbody>
      </table>
    </div>
  </div>
</div>
  )
}

export default View;