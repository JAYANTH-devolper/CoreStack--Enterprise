package com.tstpprime.hrms.controller;

import com.tstpprime.hrms.model.LeaveRequest;
import com.tstpprime.hrms.repository.LeaveRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/hrms/leaves")
@CrossOrigin(origins = "*")
public class LeaveController {

    @Autowired
    private LeaveRepository leaveRepository;

    @GetMapping
    public List<LeaveRequest> getAllLeaves() {
        return leaveRepository.findAll();
    }

    @PostMapping
    public LeaveRequest createLeaveRequest(@RequestBody LeaveRequest request) {
        request.setStatus("PENDING");
        return leaveRepository.save(request);
    }

    @PutMapping("/{id}/approve")
    public LeaveRequest approveLeave(@PathVariable Long id) {
        LeaveRequest request = leaveRepository.findById(id).orElseThrow(() -> new RuntimeException("Not found"));
        request.setStatus("APPROVED");
        return leaveRepository.save(request);
    }
}
