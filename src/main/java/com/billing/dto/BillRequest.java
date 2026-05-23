package com.billing.dto;

import lombok.Data;
import com.billing.model.Bill;
import com.billing.model.BillItem;
import java.util.List;

@Data
public class BillRequest {
    private Bill bill;
    private List<BillItem> items;
}