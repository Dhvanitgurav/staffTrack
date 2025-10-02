package com.example.StaffTrack.Service;

import com.example.StaffTrack.DTO.TaskResponseDTO;
import com.example.StaffTrack.Entity.Task;
import com.example.StaffTrack.Entity.User;
import com.example.StaffTrack.Repository.EmployeeRepository;
import com.example.StaffTrack.Repository.TaskRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.RequestBody;

import java.util.List;

@Service
@AllArgsConstructor
public class TaskService {
    private final TaskRepository taskRepo;
    private final EmployeeRepository emplRepo;
    public Task addTask(Long id, Task task){
        User user = emplRepo.findById(id).orElseThrow(() -> new RuntimeException("Employee Not Found"));
        task.setUser(user);
        return taskRepo.save(task);
    }
    public List<TaskResponseDTO> getAllTasks() {
        List<Task> tasks = taskRepo.findAll();
        return tasks.stream()
                .map(task -> new TaskResponseDTO(
                        task.getId(),
                        task.getTitle(),
                        task.getDescription(),
                        task.getStatus(),
                        task.getDueDate(),
                        task.getUser().getId(),
                        task.getUser().getName()
                ))
                .toList();
    }

    public long taskCount(){
        return taskRepo.count();
    }
    public long pendingTaskCount(){
        return taskRepo.countByStatus("pending");
    }
    public long completedTaskCount(){
        return taskRepo.countByStatus("completed");
    }
    public TaskResponseDTO updateStatus(Long id, String status){
Task task=taskRepo.findById(id).orElseThrow(() ->new RuntimeException("Task Not Found"));
task.setStatus(status);
taskRepo.save(task);
return new TaskResponseDTO(task);
    }

}
