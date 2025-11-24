package com.cafe.controller;

import com.cafe.dto.OrderRequest;
import com.cafe.entity.CartItem;
import com.cafe.entity.Customer;
import com.cafe.entity.OrderFood;
import com.cafe.repository.CartItemRepository;
import com.cafe.repository.CustomerRepository;
import com.cafe.repository.OrderFoodRepository;

import jakarta.transaction.Transactional;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private final OrderFoodRepository orderFoodRepository;
    private final CartItemRepository cartItemRepository;
    private final CustomerRepository customerRepository;

    public OrderController(OrderFoodRepository orderFoodRepository,
                           CartItemRepository cartItemRepository,
                           CustomerRepository customerRepository) {
        this.orderFoodRepository = orderFoodRepository;
        this.cartItemRepository = cartItemRepository;
        this.customerRepository = customerRepository;
    }
    @Transactional
    @PostMapping
    public ResponseEntity<?> placeOrder(@RequestBody OrderRequest request) {
        Customer customer = customerRepository.findById(request.getCustomerId()).orElse(null);
        if (customer == null) {
            return ResponseEntity.badRequest().body("Invalid customer");
        }
        List<CartItem> cartItems = cartItemRepository.findByCustomer(customer);
        if (cartItems.isEmpty()) {
            return ResponseEntity.badRequest().body("Cart is empty");
        }
        double total = cartItems.stream().mapToDouble(CartItem::getTotalPrice).sum();

        OrderFood order = new OrderFood();
        order.setCustomer(customer);
        order.setOrderDate(LocalDateTime.now());
        order.setTotalBill(total);
        order.setOrderStatus("PLACED");
        OrderFood saved = orderFoodRepository.save(order);

        cartItemRepository.deleteByCustomer(customer);
        cartItemRepository.flush();

        return ResponseEntity.ok(saved);
    }

    @GetMapping
    public ResponseEntity<?> getOrders(@RequestParam Long customerId) {
        return customerRepository.findById(customerId)
                .map(customer -> ResponseEntity.ok(orderFoodRepository.findByCustomer(customer)))
                .orElse(ResponseEntity.notFound().build());
    }
}
