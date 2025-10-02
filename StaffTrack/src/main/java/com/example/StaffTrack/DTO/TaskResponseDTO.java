package com.example.StaffTrack.DTO;

import com.example.StaffTrack.Entity.Task;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
@Data
@AllArgsConstructor
@NoArgsConstructor
public class TaskResponseDTO {
    private Long id;
        private String title;
        private String description;
        private String status;
        private LocalDate dueDate;
        private Long employeeId;
        private String employeeName;


    public TaskResponseDTO(Task task) {
        this.id= task.getId();
        this.title= task.getTitle();
        this.status=task.getStatus();

    }
}

