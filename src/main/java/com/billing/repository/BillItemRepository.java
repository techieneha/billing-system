package com.billing.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.billing.model.BillItem;

public interface BillItemRepository extends JpaRepository<BillItem, Long> {
}