package com.example.StaffTrack.Service;

import com.example.StaffTrack.DTO.DashboardResponseDTO;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@Data
@AllArgsConstructor
public class DashboardService {
    private final TaskService taskService;
    private final EmployeeService employeeService;
    public DashboardResponseDTO  getDashboardInfo(){
      long employeeCount = employeeService.totalEmployee();
      long totalTasks = taskService.taskCount();
      long pendingTasks = taskService.pendingTaskCount();
      long completeTasks = taskService.completedTaskCount();
      return  new DashboardResponseDTO(employeeCount, totalTasks, pendingTasks, completeTasks);
    }
}
