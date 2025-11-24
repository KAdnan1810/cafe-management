package com.cafe.controller;

import com.cafe.entity.Customer;
import com.cafe.repository.CustomerRepository;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/customers")
public class CustomerController {

    private final CustomerRepository customerRepository;
    private final PasswordEncoder passwordEncoder;

    public CustomerController(CustomerRepository customerRepository,
                              PasswordEncoder passwordEncoder) {
        this.customerRepository = customerRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @PostMapping
    public ResponseEntity<Customer> register(@Valid @RequestBody Customer customer) {

        // Encrypt password
        customer.setCustPassword(passwordEncoder.encode(customer.getCustPassword()));

        Customer saved = customerRepository.save(customer);
        return ResponseEntity.ok(saved);
    }

    @GetMapping
    public List<Customer> getAll() {
        return customerRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Customer> getById(@PathVariable Long id) {
        return customerRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateProfile(@PathVariable Long id, @RequestBody Customer updated) {

        return customerRepository.findById(id).map(customer -> {

            customer.setCustName(updated.getCustName());
            customer.setEmailId(updated.getEmailId());
            customer.setContactNo(updated.getContactNo());

            if (updated.getCustPassword() != null && !updated.getCustPassword().isBlank()) {
                customer.setCustPassword(passwordEncoder.encode(updated.getCustPassword()));
            }

            customerRepository.save(customer);
            return ResponseEntity.ok(customer);

        }).orElse(ResponseEntity.notFound().build());
    }
}
