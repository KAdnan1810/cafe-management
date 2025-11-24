package com.cafe.controller;

import com.cafe.dto.LoginRequest;
import com.cafe.entity.Customer;
import com.cafe.repository.CustomerRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Optional;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final CustomerRepository customerRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthController(CustomerRepository customerRepository,
                          PasswordEncoder passwordEncoder) {
        this.customerRepository = customerRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
    	
    	System.out.println("======================================");
    	System.out.println("ROLE = " + request.getRole());
    	System.out.println("EMAIL = " + request.getEmail());
    	System.out.println("PASS = " + request.getPassword());
    	System.out.println("======================================");


        // ----------------------------
        // ADMIN LOGIN CHECK
        // ----------------------------
        if ("ADMIN".equalsIgnoreCase(request.getRole())) {

            // Hardcoded admin (leave as is)
            if ("admin@cafe.com".equalsIgnoreCase(request.getEmail())
                    && "admin123".equals(request.getPassword())) {
                return ResponseEntity.ok(Map.of(
                        "role", "ADMIN",
                        "emailId", request.getEmail()
                ));
            } else {
                return ResponseEntity.status(401)
                        .body(Map.of("message", "Invalid admin credentials"));
            }
        }

        // ----------------------------
        // CUSTOMER LOGIN CHECK
        // ----------------------------
        Optional<Customer> customerOpt = customerRepository.findByEmailId(request.getEmail());

        if (customerOpt.isPresent()) {
            Customer c = customerOpt.get();

            // Compare encrypted password
            if (passwordEncoder.matches(request.getPassword(), c.getCustPassword())) {

                return ResponseEntity.ok(Map.of(
                        "role", "CUSTOMER",
                        "id", c.getId(),
                        "custName", c.getCustName(),
                        "emailId", c.getEmailId(),
                        "contactNo", c.getContactNo(),
                        "custAddress", c.getCustAddress(),
                        "custLocation", c.getCustLocation()
                ));
            }
        }

        return ResponseEntity.status(401)
                .body(Map.of("message", "Invalid customer credentials"));
    }
}
