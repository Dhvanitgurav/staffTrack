import React, { useEffect, useState } from 'react'
import './EditEmployee.css';
import { editEmployee, getIndividual } from '../../services/emplService';
import { toast } from 'react-toastify';
import { useParams } from 'react-router-dom';
const EditEmployee = () => {
    const {id}=useParams();
    const[data, setData]=useState({
        name: '',
            email: '',
            dob: '',
            department: '',
            salary: '',
            location: ''
    });


    useEffect(() =>{
const fetchIndividual = async () => {
    try {
        const response=await getIndividual(id);
        setData(response);
    } catch (error) {
        toast.error('error while loading employee');
    }
}
  fetchIndividual();  }, []);


const onChangeHandler = (event) => {
    const name=event.target.name;
    const value=event.target.value;
    setData(data => ({...data, [name]:value }));
}
const onSubmitHandler = async (event) => {
    event.preventDefault();
    try {
        await editEmployee(id, data);
        toast.success('Employee edited successfully');
        setData({
            name: '',
            email: '',
            dob: '',
            department: '',
            salary: '',
            location: ''
        });
    } catch (error) {
        toast.error('Error while edit employee');
    }
}

  return (
   <div className="d-flex justify-content-center align-items-center form-wrapper">
      <div className="card shadow-lg border-0">
        <div className="card-body p-5">
          <h3 className="card-title text-center mb-4 fw-bold text-primary">
            Edit Employee
          </h3>

          <form id="registrationForm" onSubmit={onSubmitHandler}>
            <div className="row g-3">
              {/* Name */}
              <div className="col-md-6">
                <label htmlFor="name" className="form-label fw-semibold">
                  Full Name
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="name"
                  name="name"
                  placeholder="John Doe"
                  required
                  onChange={onChangeHandler} value={data.name}
                />
              </div>

             

              {/* Email */}
              <div className="col-md-6">
                <label htmlFor="email" className="form-label fw-semibold">
                  Email Address
                </label>
                <input
                  type="email"
                  className="form-control"
                  id="email"
                  name="email"
                  placeholder="example@email.com"
                  required
                  onChange={onChangeHandler} value={data.email}
                />
              </div>

              {/* DOB */}
              <div className="col-md-6">
                <label htmlFor="dob" className="form-label fw-semibold">
                  Date of Birth
                </label>
                <input type="date" className="form-control" id="dob" name="dob" required onChange={onChangeHandler} value={data.dob} />
              </div>

              {/* Department */}
              <div className="col-md-6">
                <label htmlFor="department" className="form-label fw-semibold">
                  Department
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="department"
                  name="department"
                  placeholder="e.g. HR, IT"
                  required
                  onChange={onChangeHandler} value={data.department}
                />
              </div>

              {/* Salary */}
              <div className="col-md-6">
                <label htmlFor="salary" className="form-label fw-semibold">
                  Salary
                </label>
                <input
                  type="number"
                  name="salary"
                  className="form-control"
                  id="salary"
                  placeholder="e.g. 50000"
                  required
                  onChange={onChangeHandler} value={data.salary}
                />
              </div>

              {/* Location */}
              <div className="col-12">
                <label htmlFor="location" className="form-label fw-semibold">
                  Location
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="location"
                  name="location"
                  placeholder="City, Country"
                  required
                  onChange={onChangeHandler} value={data.location}
                />
              </div>
            </div>

            {/* Submit */}
            <div className="text-center mt-4">
              <button type="submit" className="btn btn-gradient btn-lg w-100">
                Edit Employee
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default EditEmployee;