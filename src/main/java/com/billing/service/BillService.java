package com.billing.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.billing.model.*;
import com.billing.repository.*;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class BillService {

    @Autowired
    private BillRepository billRepository;

    @Autowired
    private BillItemRepository billItemRepository;

    @Autowired
    private CustomerRepository customerRepository;

    public Bill createBill(Bill bill, List<BillItem> items) {

        // ✅ fetch full customer
        Long customerId = bill.getCustomer().getId();
        Customer customer = customerRepository.findById(customerId)
                .orElseThrow(() -> new RuntimeException("Customer not found"));

        bill.setCustomer(customer);

        double total = 0;

        for (BillItem item : items) {
            total += item.getPrice() * item.getQuantity();
            item.setBill(bill);
        }

        bill.setTotalAmount(total);
        bill.setCreatedAt(LocalDateTime.now());

        Bill savedBill = billRepository.save(bill);
        billItemRepository.saveAll(items);

        return savedBill;
    }

    public List<Bill> getAllBills() {
        return billRepository.findAll();
    }
}