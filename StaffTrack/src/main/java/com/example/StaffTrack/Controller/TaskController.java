package com.example.StaffTrack.Controller;

import com.example.StaffTrack.DTO.TaskResponseDTO;
import com.example.StaffTrack.DTO.TaskStatusUpdateRequest;
import com.example.StaffTrack.Entity.Task;
import com.example.StaffTrack.Service.TaskService;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RequestMapping("/api/tasks")
@RestController
@AllArgsConstructor
@CrossOrigin("*")
public class TaskController {
    private final TaskService taskService;

    @PostMapping("/add/{id}")
    public Task addEmployeeTask(@PathVariable Long id, @RequestBody Task task) {
        return taskService.addTask(id, task);
    }

    @GetMapping("/get")
    public List<TaskResponseDTO> viewTasks() {
        return taskService.getAllTasks();
    }
    @PutMapping("/{id}/updateStatus")
    public ResponseEntity<TaskResponseDTO> statusUpdate(@PathVariable Long id, @RequestBody TaskStatusUpdateRequest request){
        TaskResponseDTO update=taskService.updateStatus(id, request.getStatus());
        return ResponseEntity.ok(update);
    }
}
    /*@GetMapping("/count")
    public long countEmployeeTask(){
        return taskService.taskCount();
    }
    @GetMapping("/count/pending")
    public long pendingCountTask(){
        return taskService.pendingTaskCount();
    }

    @GetMapping("/count/complete")
    public long completedCountTask(){
        return taskService.completedTaskCount();
    }
}*/
