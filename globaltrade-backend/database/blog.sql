CREATE TABLE IF NOT EXISTS `blog_posts` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `title` VARCHAR(255) NOT NULL,
  `slug` VARCHAR(255) NOT NULL UNIQUE,
  `excerpt` TEXT,
  `content` LONGTEXT NOT NULL,
  `category` VARCHAR(100),
  `author` VARCHAR(100),
  `author_avatar` VARCHAR(255),
  `image_url` VARCHAR(255),
  `published_date` DATETIME NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Add some sample data
INSERT INTO `blog_posts` (`title`, `slug`, `excerpt`, `content`, `category`, `author`, `author_avatar`, `image_url`, `published_date`) VALUES
('The Future of Global Logistics', 'future-of-global-logistics', 'A deep dive into the technologies and trends shaping the future of the logistics industry.', '<p>The logistics industry is on the verge of a technological revolution. From AI-powered predictive analytics to blockchain-based supply chain tracking, the future is digital. This post explores the key technologies that are set to redefine how goods are moved, managed, and monitored across the globe.</p><p>We will cover topics like drone delivery, autonomous trucking, and smart warehousing. Join us as we unpack the complexities and opportunities of this exciting new era in logistics.</p>', 'Technology', 'Jane Doe', 'https://i.pravatar.cc/150?u=jane', '/assets/service-air.jpg', '2025-09-15 10:00:00'),
('Navigating Customs in a Post-Pandemic World', 'navigating-customs-post-pandemic', 'Expert tips on how to handle customs clearance smoothly as global trade adapts to new regulations.', '<p>The global pandemic has reshaped international trade, introducing new challenges and regulations for customs clearance. In this article, we provide a comprehensive guide for importers and exporters on how to navigate this new landscape. We discuss changes in documentation, the rise of digital customs processes, and strategies to avoid costly delays.</p>', 'Customs', 'John Smith', 'https://i.pravatar.cc/150?u=john', '/assets/service-ship.jpg', '2025-09-28 14:30:00'),
('Sustainable Supply Chains: A Win-Win for Planet and Profit', 'sustainable-supply-chains', 'Discover how sustainable practices in logistics can reduce environmental impact and improve your bottom line.', '<p>Sustainability is no longer just a buzzword; it is a business imperative. This post highlights the benefits of building a green supply chain. We explore eco-friendly transportation options, waste reduction strategies, and how transparency can enhance brand reputation and profitability. Learn how to make your logistics operations both environmentally and economically sustainable.</p>', 'Sustainability', 'Emily White', 'https://i.pravatar.cc/150?u=emily', '/assets/service-truck.jpg', '2025-10-05 11:20:00');
