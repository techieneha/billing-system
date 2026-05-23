package com.billing.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.billing.model.Product;

public interface ProductRepository extends JpaRepository<Product, Long> {
}