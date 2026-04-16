package com.tstpprime.legal.controller;

import com.tstpprime.legal.model.ComplianceDoc;
import com.tstpprime.legal.repository.ComplianceDocRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/legal/compliance")
@CrossOrigin(origins = "*")
public class ComplianceDocController {

    @Autowired
    private ComplianceDocRepository docRepository;

    @GetMapping
    public List<ComplianceDoc> getAllDocs() {
        return docRepository.findAll();
    }

    @PostMapping
    public ComplianceDoc uploadDoc(@RequestBody ComplianceDoc doc) {
        doc.setIsApproved(false);
        return docRepository.save(doc);
    }

    @PutMapping("/{id}/approve")
    public ComplianceDoc approveDoc(@PathVariable Long id) {
        ComplianceDoc doc = docRepository.findById(id).orElseThrow();
        doc.setIsApproved(true);
        return docRepository.save(doc);
    }

    @DeleteMapping("/{id}")
    public void deleteDoc(@PathVariable Long id) {
        docRepository.deleteById(id);
    }
}
