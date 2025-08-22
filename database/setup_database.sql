-- Green Step Chicken & Pizza Database Setup
-- Run this file in your MySQL database to create the necessary tables

-- Create database
CREATE DATABASE IF NOT EXISTS greenstep_db;
USE greenstep_db;

-- Create orders table
CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    customer_name VARCHAR(255) NOT NULL,
    phone VARCHAR(50) NOT NULL,
    address TEXT NOT NULL,
    order_items JSON NOT NULL,
    total_amount DECIMAL(10,2) NOT NULL,
    special_instructions TEXT,
    delivery_time VARCHAR(50) DEFAULT 'asap',
    order_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    status ENUM('pending', 'confirmed', 'preparing', 'out_for_delivery', 'delivered', 'cancelled') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create contact_messages table
CREATE TABLE IF NOT EXISTS contact_messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255),
    phone VARCHAR(50) NOT NULL,
    subject VARCHAR(255) DEFAULT 'General Inquiry',
    message TEXT NOT NULL,
    status ENUM('unread', 'read', 'replied') DEFAULT 'unread',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create menu_items table (optional - for dynamic menu management)
CREATE TABLE IF NOT EXISTS menu_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    category ENUM('pizza', 'rice', 'chicken', 'noodles', 'drinks') NOT NULL,
    image_url VARCHAR(500),
    is_available BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert sample menu items
INSERT INTO menu_items (name, description, price, category, image_url) VALUES
-- Pizza items
('Pepperoni Pizza', 'Classic pepperoni with melted mozzarella cheese', 45.00, 'pizza', 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300&h=200&fit=crop'),
('Margherita Pizza', 'Fresh tomatoes, mozzarella, and basil', 40.00, 'pizza', 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=300&h=200&fit=crop'),
('Chicken Pizza', 'Grilled chicken with vegetables', 50.00, 'pizza', 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=300&h=200&fit=crop'),
('Supreme Pizza', 'Loaded with all your favorite toppings', 55.00, 'pizza', 'https://images.unsplash.com/photo-1571066811605-7169d9d0e6e3?w=300&h=200&fit=crop'),

-- Rice items
('Jollof Rice', 'Traditional Ghanaian jollof rice with chicken', 25.00, 'rice', 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=300&h=200&fit=crop'),
('Fried Rice', 'Chinese-style fried rice with vegetables', 20.00, 'rice', 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=300&h=200&fit=crop'),
('Waakye', 'Rice and beans with stew and meat', 18.00, 'rice', 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=300&h=200&fit=crop'),
('Plain Rice', 'Steamed white rice with stew', 15.00, 'rice', 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=300&h=200&fit=crop'),

-- Chicken items
('Spicy Wings', 'Hot and spicy chicken wings', 35.00, 'chicken', 'https://images.unsplash.com/photo-1567620832904-9fe5cf175bc5?w=300&h=200&fit=crop'),
('BBQ Wings', 'Sweet and tangy BBQ sauce', 35.00, 'chicken', 'https://images.unsplash.com/photo-1567620832904-9fe5cf175bc5?w=300&h=200&fit=crop'),
('Honey Wings', 'Sweet honey glazed wings', 35.00, 'chicken', 'https://images.unsplash.com/photo-1567620832904-9fe5cf175bc5?w=300&h=200&fit=crop'),
('Plain Wings', 'Simple grilled chicken wings', 30.00, 'chicken', 'https://images.unsplash.com/photo-1567620832904-9fe5cf175bc5?w=300&h=200&fit=crop'),

-- Noodle items
('Chicken Noodles', 'Stir-fried noodles with chicken', 25.00, 'noodles', 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=300&h=200&fit=crop'),
('Beef Noodles', 'Noodles with tender beef strips', 28.00, 'noodles', 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=300&h=200&fit=crop'),
('Vegetable Noodles', 'Fresh vegetables with noodles', 20.00, 'noodles', 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=300&h=200&fit=crop'),

-- Drink items
('Soft Drinks', 'Coca Cola, Fanta, Sprite', 5.00, 'drinks', 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=300&h=200&fit=crop'),
('Bottled Water', 'Pure drinking water', 2.00, 'drinks', 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=300&h=200&fit=crop'),
('Fresh Juice', 'Orange, Pineapple, Mango', 8.00, 'drinks', 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=300&h=200&fit=crop');

-- Create indexes for better performance
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_date ON orders(order_date);
CREATE INDEX idx_contact_status ON contact_messages(status);
CREATE INDEX idx_contact_date ON contact_messages(created_at);
CREATE INDEX idx_menu_category ON menu_items(category);
CREATE INDEX idx_menu_available ON menu_items(is_available);

-- Create admin user table (optional - for admin panel)
CREATE TABLE IF NOT EXISTS admin_users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    email VARCHAR(255),
    role ENUM('admin', 'manager') DEFAULT 'admin',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert default admin user (password: admin123)
INSERT INTO admin_users (username, password_hash, email, role) VALUES
('admin', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin@greenstep.com', 'admin');

-- Create settings table (optional - for website configuration)
CREATE TABLE IF NOT EXISTS settings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    setting_key VARCHAR(100) UNIQUE NOT NULL,
    setting_value TEXT,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert default settings
INSERT INTO settings (setting_key, setting_value, description) VALUES
('restaurant_name', 'Green Step Chicken & Pizza', 'Restaurant name'),
('phone_number', '0598134638', 'Contact phone number'),
('whatsapp_number', '233598134638', 'WhatsApp number'),
('address', 'Sunyani Fiapre, Inside Frimps Oil Filling Station', 'Restaurant address'),
('opening_hours', '8:00 AM - 10:00 PM', 'Opening hours'),
('delivery_fee', '5', 'Delivery fee in Ghana Cedis'),
('free_delivery_threshold', '50', 'Minimum order for free delivery'),
('facebook_url', '#', 'Facebook page URL'),
('instagram_url', '#', 'Instagram page URL'),
('whatsapp_url', 'https://wa.me/233598134638', 'WhatsApp contact URL');

-- Show success message
SELECT 'Database setup completed successfully!' AS message;

