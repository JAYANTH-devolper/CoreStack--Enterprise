package com.tstpprime.legal.controller;

import com.tstpprime.legal.model.Contract;
import com.tstpprime.legal.repository.ContractRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/legal/contracts")
@CrossOrigin(origins = "*")
public class ContractController {

    @Autowired
    private ContractRepository contractRepository;

    @GetMapping
    public List<Contract> getAllContracts() {
        return contractRepository.findAll();
    }

    @PostMapping
    public Contract createContract(@RequestBody Contract contract) {
        if(contract.getStatus() == null) {
            contract.setStatus("IN_REVIEW");
        }
        return contractRepository.save(contract);
    }

    @DeleteMapping("/{id}")
    public void deleteContract(@PathVariable Long id) {
        contractRepository.deleteById(id);
    }
}
