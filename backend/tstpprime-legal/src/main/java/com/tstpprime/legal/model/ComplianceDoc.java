package com.tstpprime.legal.model;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "compliance_docs")
public class ComplianceDoc {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String type; // NDA, TAX, CERTIFICATION
    private LocalDate uploadedAt;
    private Boolean isApproved;

    public ComplianceDoc() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public LocalDate getUploadedAt() { return uploadedAt; }
    public void setUploadedAt(LocalDate uploadedAt) { this.uploadedAt = uploadedAt; }

    public Boolean getIsApproved() { return isApproved; }
    public void setIsApproved(Boolean isApproved) { this.isApproved = isApproved; }
}
