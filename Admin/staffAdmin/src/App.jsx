import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar/Sidebar";
import AddEmpl from "./pages/AddEmployee/AddEmpl";
import { ToastContainer, toast } from 'react-toastify';
import View from "./pages/ViewEmployee/View";
import "bootstrap-icons/font/bootstrap-icons.css";
import EditEmployee from "./pages/EditEmployee/EditEmployee";
import AddTasks from "./pages/AddTasks/AddTasks";
import ViewTasks from "./pages/ViewTasks/ViewTasks";
import HomePage from "./pages/HomePage/HomePage";
import './App.css';
function App() {
  return (
 
      <div className="d-flex">
        <Sidebar />
        <ToastContainer position="top-right" autoClose={3000} />
        <main className="main-content">
          <Routes>
            <Route path="/add" element={<AddEmpl />} />
            <Route path="/list" element={<View/>}/>
            <Route path="/edit/:id" element={<EditEmployee/>}/>
            <Route path="/addTasks" element={<AddTasks/>}/>
            <Route path="/viewTasks" element={<ViewTasks/>}/>
            <Route path="/" element={<HomePage/>}/>
          </Routes>
        </main>
      </div>

  );
}

export default App;
