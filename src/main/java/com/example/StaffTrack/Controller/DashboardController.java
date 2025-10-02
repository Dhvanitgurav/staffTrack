package com.example.StaffTrack.Controller;

import com.example.StaffTrack.DTO.DashboardResponseDTO;
import com.example.StaffTrack.Service.DashboardService;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
@RestController
@RequestMapping("/api")
@AllArgsConstructor
@CrossOrigin("*")
public class DashboardController {
    private final DashboardService dashboardService;
    @GetMapping("/admin")
    public DashboardResponseDTO getDashboard(){
        return dashboardService.getDashboardInfo();
    }
}
