package com.example.StaffTrack.Repository;

import com.example.StaffTrack.Entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EmployeeRepository extends JpaRepository<User, Long>{

}
