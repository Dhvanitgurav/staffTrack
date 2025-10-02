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

export const editEmployee = async (id, empData) => {
    try {
        const response = await axios.put(`http://localhost:8080/api/employees/update/${id}`, empData);
        return response;
    } catch (error) {
        console.log(error);
        throw error;
    }
}