import axios from "axios";

export const addEmployee = async (empData) =>{
try {
    const response=await axios.post('http://localhost:8080/api/employees/add', empData);
    return response;
} catch (error) {
    console.log(error);
    throw error;
}
}

export const getEmployee = async () =>{
    try{
const response= await axios.get('http://localhost:8080/api/employees/get');
return response.data;
    }
    catch(error){
console.log(error);
throw error;
    }
}
export const getIndividual = async (id) => {
    try {
        const response=await axios.get(`http://localhost:8080/api/employees/get/${id}`);
        return response.data;
    } catch (error) {
        console.log(error);
        throw error;
    }
}

export const deleteEmployee = async (id) =>{
    try {
        const response= await axios.delete(`http://localhost:8080/api/employees/delete/${id}`);
        return response.status===204 || response.status===200;

    } catch (error) {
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