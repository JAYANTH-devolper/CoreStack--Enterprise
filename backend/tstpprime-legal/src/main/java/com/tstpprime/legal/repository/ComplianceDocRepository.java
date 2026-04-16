package com.tstpprime.legal.repository;

import com.tstpprime.legal.model.ComplianceDoc;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ComplianceDocRepository extends JpaRepository<ComplianceDoc, Long> {
}
