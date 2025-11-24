CREATE TABLE IF NOT EXISTS customers (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    cust_name VARCHAR(255),
    email_id VARCHAR(255) UNIQUE NOT NULL,
    cust_password VARCHAR(255),
    cust_address VARCHAR(255),
    contact_no VARCHAR(50),
    cust_location VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS foods (
    food_id BIGINT PRIMARY KEY AUTO_INCREMENT,
    food_name VARCHAR(255),
    food_type VARCHAR(255),
    food_category VARCHAR(255),
    food_desc TEXT,
    food_price DOUBLE,
    image VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS cart_items (
    cart_id BIGINT PRIMARY KEY AUTO_INCREMENT,
    customer_id BIGINT,
    food_id BIGINT,
    quantity INT,
    total_price DOUBLE,
    CONSTRAINT fk_cart_customer FOREIGN KEY (customer_id) REFERENCES customers(id),
    CONSTRAINT fk_cart_food FOREIGN KEY (food_id) REFERENCES foods(food_id)
);

CREATE TABLE IF NOT EXISTS orders (
    order_id BIGINT PRIMARY KEY AUTO_INCREMENT,
    customer_id BIGINT,
    order_date DATETIME,
    total_bill DOUBLE,
    order_status VARCHAR(50),
    CONSTRAINT fk_order_customer FOREIGN KEY (customer_id) REFERENCES customers(id)
);
