import React, { useEffect, useState } from 'react'
import './Tasks.css';
import { getEmployee, updateTaskStatus } from '../../services/taskService';
import { toast } from 'react-toastify';
import { useParams } from 'react-router-dom';

const Tasks = () => {
  const [employee, setEmployee] = useState(null);
  const { id } = useParams();

  const fetchTasksOfEmployee = async (id) => {
    try {
      const response = await getEmployee(id);
      setEmployee(response);
    } catch (error) {
      toast.error('Error while fetching tasks');
    }
  }

  const updateStausOfTask = async (taskId, newStatus) => {
    try {
      await updateTaskStatus(taskId, newStatus); 
      toast.success(`Task updated to ${newStatus}`);
      fetchTasksOfEmployee(id); 
    } catch (error) {
      toast.error('Error while updating status');
    }
  }

  useEffect(() => {
    fetchTasksOfEmployee(id);
  }, [id]);

  return (
    <div className="container-fluid parent py-4 mt-5">
      <div className="card shadow-sm">
        <div className="card-body">
          <table className="table table-bordered table-hover w-100">
            <thead className="table-light">
              <tr>
                <th>Title</th>
                <th>Description</th>
                <th>Status</th>
                <th>Due Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {employee?.tasks?.length > 0 ? (
                employee.tasks.map((item, index) => (
                  <tr key={index}>
                    <td>{item.title}</td>
                    <td>{item.description}</td>
                    <td>{item.status}</td>
                    <td>{item.dueDate}</td>
                    <td>
                      {item.status === "Pending" && (
                        <>
                          <button
                            onClick={() => updateStausOfTask(item.id, "Accepted")}
                            className="btn btn-success me-2"
                          >
                            Accept
                          </button>
                          <button
                            className="btn btn-danger"
                            onClick={() => updateStausOfTask(item.id, "Rejected")}
                          >
                            Reject
                          </button>
                        </>
                      )}
                      {item.status === "Accepted" && (
                        <button
                          className="btn btn-primary"
                          onClick={() => updateStausOfTask(item.id, "Completed")}
                        >
                          Complete
                        </button>
                      )}
                      {item.status === "Completed" && (
                        <span className="badge bg-secondary">Completed</span>
                      )}
                       {item.status === "Rejected" && (
                        <span className="badge bg-danger">Rejected</span>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center text-muted">
                    No Tasks found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Tasks;
