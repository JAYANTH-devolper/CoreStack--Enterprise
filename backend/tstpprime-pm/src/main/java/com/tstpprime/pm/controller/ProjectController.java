package com.tstpprime.pm.controller;

import com.tstpprime.pm.model.Project;
import com.tstpprime.pm.repository.ProjectRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/projects")
@CrossOrigin(origins = "*")
public class ProjectController {

    @Autowired
    private ProjectRepository projectRepository;

    @GetMapping
    public List<Project> getAllProjects() {
        return projectRepository.findAll();
    }

    @PostMapping
    public Project createProject(@RequestBody Project project) {
        if(project.getStatus() == null) {
            project.setStatus("PLANNING");
        }
        return projectRepository.save(project);
    }
}
