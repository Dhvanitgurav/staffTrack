package com.example.StaffTrack.Controller;

import com.example.StaffTrack.Entity.User;
import com.example.StaffTrack.Service.EmployeeService;
import lombok.AllArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/employees")
@AllArgsConstructor
@CrossOrigin("*")
public class EmployeeController {
private final EmployeeService employeeService;
@PostMapping("/add")
public User addUser(@RequestBody User user){
    return employeeService.addEmp(user);
}
@GetMapping("/get")
    public List<User> getUsers(){
    return employeeService.getEmpls();
}
@GetMapping("/get/{id}")
    public User getUser(@PathVariable Long id){
    return employeeService.getEmpl(id);
}
@PutMapping("/update/{id}")
    public User updateUser(@PathVariable Long id, @RequestBody User user){
    return employeeService.updateEmpl(id, user);

}
@DeleteMapping("/delete/{id}")
public void deleteUser(@PathVariable Long id){
    employeeService.deleteEmpl(id);
}

/*@GetMapping("/count")
public long countUser(){
    return employeeService.totalEmployee();
}*/
}
