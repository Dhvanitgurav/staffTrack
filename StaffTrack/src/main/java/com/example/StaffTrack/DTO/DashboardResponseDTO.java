package com.example.StaffTrack.DTO;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
public class DashboardResponseDTO {
    private long totalEmployees;
    private long totalTasks;
    private long pendingTasks;
    private long completedTasks;
}
