package com.billing.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import com.billing.dto.BillRequest;
import com.billing.model.Bill;
import com.billing.service.BillService;

@RestController
@RequestMapping("/api/bills")
@CrossOrigin
public class BillController {

    @Autowired
    private BillService billService;

    @PostMapping
    public Bill createBill(@RequestBody BillRequest request) {
        return billService.createBill(
                request.getBill(),
                request.getItems()
        );
    }

@GetMapping
    public List<Bill> getAllBills() {
    return billService.getAllBills();
}
}