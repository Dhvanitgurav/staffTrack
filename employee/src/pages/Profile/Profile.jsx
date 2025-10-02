import React, { useEffect, useState } from 'react'
import './Profile.css';
import { useParams } from 'react-router-dom';
import { editEmployee, getEmployee } from '../../services/employeeService';
import { toast } from 'react-toastify';

const Profile = () => {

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
        const response=await getEmployee(id);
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
        toast.success('Profile edited successfully');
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
   <div className="d-flex justify-content-center align-items-center form-wrapper mt-5">
      <div className="card shadow-lg border-0">
        <div className="card-body p-5">
          <h3 className="card-title text-center mb-4 fw-bold text-primary">
            Edit Profile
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
                Submit
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
  
}

export default Profile;