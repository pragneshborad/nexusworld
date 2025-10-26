-- Create products table to store product catalog
CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  category VARCHAR(100) NOT NULL,
  region VARCHAR(100) NOT NULL,
  hsCode VARCHAR(20) NOT NULL,
  image VARCHAR(500),
  description TEXT,
  price DECIMAL(10, 2),
  moq INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_category (category),
  INDEX idx_region (region),
  INDEX idx_hsCode (hsCode)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert sample products (matching existing table structure)
INSERT INTO products (title, category, region, hsCode, image, description, price) VALUES
('Premium Cotton T-Shirts', 'Textiles', 'Asia', '6109.10', 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800', 'High-quality cotton t-shirts, perfect for casual wear or custom branding. Available in various sizes and colors.', 12.99),
('Industrial Sewing Machine', 'Machinery', 'Asia', '8452.21', 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800', 'Robust and efficient industrial sewing machine for high-volume textile production. Features advanced stitching options.', 1200.00),
('Organic Fertilizer', 'Agriculture', 'Americas', '3101.00', 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800', 'Eco-friendly organic fertilizer to boost crop yield and soil health. Suitable for all types of agriculture.', 25.50),
('Polyethylene Resin', 'Chemicals', 'Europe', '3901.10', 'https://images.unsplash.com/photo-1580982324272-90a85aafd03b?w=800', 'Versatile polyethylene resin for plastic manufacturing, packaging, and various industrial applications.', 1.80),
('Denim Jeans', 'Textiles', 'Asia', '6203.42', 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=800', 'Classic denim jeans made from durable cotton. Comfortable fit for everyday wear.', 35.00),
('CNC Milling Machine', 'Machinery', 'Europe', '8459.51', 'https://images.unsplash.com/photo-1565191999001-551c187427bb?w=800', 'Precision CNC milling machine for intricate metal and plastic fabrication. High accuracy and automation.', 25000.00),
('Wheat Grain', 'Agriculture', 'Americas', '1001.99', 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=800', 'Premium quality wheat grain, ideal for milling and baking. Sourced from sustainable farms.', 0.50),
('Paint Additives', 'Chemicals', 'Europe', '3204.17', 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=800', 'Specialized paint additives to enhance durability, finish, and application properties of various paints.', 15.75),
('Silk Fabric Rolls', 'Textiles', 'Asia', '5007.20', 'https://images.unsplash.com/photo-1558769132-cb1aea3c89d3?w=800', 'Luxurious silk fabric rolls, perfect for high-end apparel and home furnishings. Smooth and lustrous.', 50.00),
('Hydraulic Press', 'Machinery', 'Asia', '8462.91', 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800', 'Heavy-duty hydraulic press for metal forming and assembly tasks. High force and reliable performance.', 15000.00),
('Coffee Beans', 'Agriculture', 'Americas', '0901.11', 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800', 'Freshly roasted coffee beans, rich in aroma and flavor. Ideal for cafes and home brewing.', 8.99),
('Industrial Adhesives', 'Chemicals', 'Europe', '3506.91', 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=800', 'Strong industrial adhesives for bonding various materials. Fast-drying and high-strength.', 20.00);
