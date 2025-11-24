package com.cafe.controller;

import com.cafe.entity.Food;
import com.cafe.repository.FoodRepository;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/foods")
public class FoodController {

    private final FoodRepository foodRepository;

    public FoodController(FoodRepository foodRepository) {
        this.foodRepository = foodRepository;
    }

    @GetMapping
    public List<Food> getAllFood() {
        return foodRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Food> getFood(@PathVariable Long id) {
        return foodRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Food> addFood(@Valid @RequestBody Food food) {
        Food saved = foodRepository.save(food);
        return ResponseEntity.ok(saved);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Food> updateFood(@PathVariable Long id, @RequestBody Food food) {
        return foodRepository.findById(id)
                .map(existing -> {
                    existing.setFoodName(food.getFoodName());
                    existing.setFoodType(food.getFoodType());
                    existing.setFoodCategory(food.getFoodCategory());
                    existing.setFoodDesc(food.getFoodDesc());
                    existing.setFoodPrice(food.getFoodPrice());
                    existing.setImage(food.getImage());
                    return ResponseEntity.ok(foodRepository.save(existing));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteFood(@PathVariable Long id) {
        if (!foodRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        foodRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/search/name")
    public List<Food> searchByName(@RequestParam String q) {
        return foodRepository.findByFoodNameContainingIgnoreCase(q);
    }

    @GetMapping("/search/category")
    public List<Food> searchByCategory(@RequestParam String category) {
        return foodRepository.findByFoodCategoryContainingIgnoreCase(category);
    }
}
