import axios from "axios";

export const getDashboard = async () => {
    try {
        const response=await axios.get('http://localhost:8080/api/admin');
        return response.data;
    } catch (error) {
        console.log(error);
        throw error;
    }
}