package com.cafe.controller;

import com.cafe.dto.CartRequest;
import com.cafe.entity.CartItem;
import com.cafe.entity.Customer;
import com.cafe.entity.Food;
import com.cafe.repository.CartItemRepository;
import com.cafe.repository.CustomerRepository;
import com.cafe.repository.FoodRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/cart")
public class CartController {

    private final CartItemRepository cartItemRepository;
    private final CustomerRepository customerRepository;
    private final FoodRepository foodRepository;

    public CartController(CartItemRepository cartItemRepository,
                          CustomerRepository customerRepository,
                          FoodRepository foodRepository) {
        this.cartItemRepository = cartItemRepository;
        this.customerRepository = customerRepository;
        this.foodRepository = foodRepository;
    }

    // GET CART
    @GetMapping
    public ResponseEntity<List<CartItem>> getCart(@RequestParam Long customerId) {
        return customerRepository.findById(customerId)
                .map(customer -> ResponseEntity.ok(cartItemRepository.findByCustomer(customer)))
                .orElse(ResponseEntity.notFound().build());
    }

    // ADD OR UPDATE CART ITEM
    @PostMapping
    public ResponseEntity<?> addToCart(@RequestBody CartRequest request) {

        Customer customer = customerRepository.findById(request.getCustomerId()).orElse(null);
        Food food = foodRepository.findById(request.getFoodId()).orElse(null);

        if (customer == null || food == null) {
            return ResponseEntity.badRequest().body("Invalid customer or food");
        }

        // Check if item already exists
        List<CartItem> items = cartItemRepository.findByCustomer(customer);
        CartItem existing = items.stream()
                .filter(i -> i.getFood().getFoodId().equals(food.getFoodId()))
                .findFirst()
                .orElse(null);

        if (existing != null) {
            // increase quantity
            existing.setQuantity(existing.getQuantity() + request.getQuantity());
            CartItem saved = cartItemRepository.save(existing);
            return ResponseEntity.ok(saved);
        }

        // If not exists, create new
        CartItem item = new CartItem();
        item.setCustomer(customer);
        item.setFood(food);
        item.setQuantity(request.getQuantity());
        CartItem saved = cartItemRepository.save(item);

        return ResponseEntity.ok(saved);
    }

    // UPDATE QUANTITY
    @PutMapping("/{cartId}")
    public ResponseEntity<CartItem> updateCart(@PathVariable Long cartId,
                                               @RequestBody CartRequest request) {
        return cartItemRepository.findById(cartId)
                .map(existing -> {
                    existing.setQuantity(request.getQuantity());
                    CartItem saved = cartItemRepository.save(existing);
                    return ResponseEntity.ok(saved);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    // DELETE CART ITEM
    @DeleteMapping("/{cartId}")
    public ResponseEntity<Void> deleteItem(@PathVariable Long cartId) {
        if (!cartItemRepository.existsById(cartId)) {
            return ResponseEntity.notFound().build();
        }
        cartItemRepository.deleteById(cartId);
        return ResponseEntity.noContent().build();
    }
}
