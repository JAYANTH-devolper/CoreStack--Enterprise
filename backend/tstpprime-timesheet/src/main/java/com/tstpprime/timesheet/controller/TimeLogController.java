package com.tstpprime.timesheet.controller;

import com.tstpprime.timesheet.model.TimeLog;
import com.tstpprime.timesheet.repository.TimeLogRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/timelogs")
@CrossOrigin(origins = "*")
public class TimeLogController {

    @Autowired
    private TimeLogRepository timeLogRepository;

    @GetMapping("/timesheet/{timesheetId}")
    public List<TimeLog> getLogsByTimesheet(@PathVariable Long timesheetId) {
        return timeLogRepository.findByTimesheetId(timesheetId);
    }

    @PostMapping
    public TimeLog createLog(@RequestBody TimeLog timeLog) {
        return timeLogRepository.save(timeLog);
    }
}
