package com.billing.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Data
public class Bill {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private double totalAmount;
    private LocalDateTime createdAt;

    @ManyToOne   
    private Customer customer;

    @OneToMany(mappedBy = "bill")
    private List<BillItem> items;
}
