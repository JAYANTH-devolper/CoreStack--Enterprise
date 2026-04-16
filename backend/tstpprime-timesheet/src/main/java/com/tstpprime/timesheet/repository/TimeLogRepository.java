package com.tstpprime.timesheet.repository;

import com.tstpprime.timesheet.model.TimeLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface TimeLogRepository extends JpaRepository<TimeLog, Long> {
    List<TimeLog> findByTimesheetId(Long timesheetId);
}
