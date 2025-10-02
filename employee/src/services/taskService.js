import axios from "axios";
export const getEmployee = async (id) =>{
    try{
const response= await axios.get(`http://localhost:8080/api/employees/get/${id}`);
return response.data;
    }
    catch(error){
console.log(error);
throw error;
    }
}

export const updateTaskStatus = async (id, newStatus) => {
    try {
        const response=await axios.put(`http://localhost:8080/api/tasks/${id}/updateStatus`, {status: newStatus});
        return response.data;
    } catch (error) {
       console.log(error);
       throw new error; 
    }
}
