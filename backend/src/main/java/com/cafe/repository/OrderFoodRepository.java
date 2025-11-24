package com.cafe.repository;

import com.cafe.entity.Customer;
import com.cafe.entity.OrderFood;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface OrderFoodRepository extends JpaRepository<OrderFood, Long> {
    List<OrderFood> findByCustomer(Customer customer);
}
