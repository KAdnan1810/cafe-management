INSERT INTO customers (cust_name, email_id, cust_password, cust_address, contact_no, cust_location)
VALUES ('Demo Customer', 'customer@cafe.com', 'password', 'Some address', '9999999999', 'City')
ON DUPLICATE KEY UPDATE email_id = email_id;

INSERT INTO foods (food_name, food_type, food_category, food_desc, food_price, image)
VALUES ('Masala Dosa', 'VEG', 'South Indian', 'Crispy dosa with masala', 80.0, 'dosa.jpg')
ON DUPLICATE KEY UPDATE food_name = food_name;
