package com.example.StaffTrack.Service;

import com.example.StaffTrack.Entity.User;
import com.example.StaffTrack.Repository.EmployeeRepository;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@AllArgsConstructor
public class EmployeeService {
    private final EmployeeRepository repo;

    public User addEmp(User user) {
        return repo.save(user);
    }

    public List<User> getEmpls() {
        return repo.findAll();
    }

    public User getEmpl(Long id) {
        return repo.findById(id).orElseThrow(() -> new RuntimeException("User Not Found"));
    }

    public User updateEmpl(Long id, User user) {
        User existingUser = repo.findById(id).orElseThrow(() -> new RuntimeException("user not found"));
        existingUser.setName(user.getName());
        existingUser.setEmail(user.getEmail());
        existingUser.setDepartment(user.getDepartment());
        existingUser.setSalary(user.getSalary());
       return repo.save(existingUser);
    }
    public void deleteEmpl(Long id){
        repo.deleteById(id);
    }
    public long totalEmployee(){
        return repo.count();
    }
}
