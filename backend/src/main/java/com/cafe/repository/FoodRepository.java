package com.cafe.repository;

import com.cafe.entity.Food;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface FoodRepository extends JpaRepository<Food, Long> {
    List<Food> findByFoodNameContainingIgnoreCase(String foodName);
    List<Food> findByFoodCategoryContainingIgnoreCase(String foodCategory);
}
