import axios from "axios";

export const addTask = async (taskData, id) => {
    try {
        const response= await axios.post(`http://localhost:8080/api/tasks/add/${id}`, taskData);
        return response.data
    } catch (error) {
        console.log(error);
        throw error;
    }
}
export const getEmployeeTask = async () => {
    try {
        const response = await axios.get("http://localhost:8080/api/tasks/get");
         console.log(response.data);
        return response.data;
    } catch (error) {
        console.log(error);
        throw error;
    }
}
