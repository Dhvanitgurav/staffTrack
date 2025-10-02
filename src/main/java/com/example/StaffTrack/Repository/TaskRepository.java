package com.example.StaffTrack.Repository;

import com.example.StaffTrack.Entity.Task;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TaskRepository extends JpaRepository<Task, Long> {
long countByStatus(String status);
}
