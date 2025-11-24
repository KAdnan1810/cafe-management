package com.cafe.repository;

import com.cafe.entity.CartItem;
import com.cafe.entity.Customer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

import java.util.List;

public interface CartItemRepository extends JpaRepository<CartItem, Long>, JpaSpecificationExecutor<CartItem> {
    List<CartItem> findByCustomer(Customer customer);
    void deleteByCustomer(Customer customer);
}
