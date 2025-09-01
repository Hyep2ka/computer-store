-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Máy chủ: 127.0.0.1
-- Thời gian đã tạo: Th9 01, 2025 lúc 11:09 AM
-- Phiên bản máy phục vụ: 10.4.32-MariaDB
-- Phiên bản PHP: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Cơ sở dữ liệu: `computer_store`
--

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `cart_items`
--

CREATE TABLE `cart_items` (
  `id` int(11) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `product_id` int(11) DEFAULT NULL,
  `quantity` int(11) DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `categories`
--

CREATE TABLE `categories` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `description` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `categories`
--

INSERT INTO `categories` (`id`, `name`, `description`) VALUES
(1, 'laptop', NULL),
(2, 'pc', NULL),
(3, 'linhkien', NULL);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `orders`
--

CREATE TABLE `orders` (
  `id` int(11) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `note` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `orders`
--

INSERT INTO `orders` (`id`, `user_id`, `note`, `created_at`) VALUES
(4, 1, 'Giao hàng nhanh, thanh toán khi nhận', '2025-08-18 02:15:00'),
(5, 3, 'Khách yêu cầu gói quà', '2025-08-18 03:20:00'),
(6, 4, 'Liên hệ trước khi giao', '2025-08-18 04:30:00');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `order_items`
--

CREATE TABLE `order_items` (
  `id` int(11) NOT NULL,
  `order_id` int(11) DEFAULT NULL,
  `product_id` int(11) DEFAULT NULL,
  `quantity` int(11) DEFAULT NULL,
  `price` decimal(10,2) DEFAULT NULL,
  `note` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `order_items`
--

INSERT INTO `order_items` (`id`, `order_id`, `product_id`, `quantity`, `price`, `note`) VALUES
(7, 4, 1, 1, 15990000.00, 'Mua 1 laptop Asus'),
(8, 4, 3, 2, 2590000.00, '2 ổ cứng SSD'),
(9, 5, 2, 1, 21990000.00, '1 MacBook Air M1'),
(10, 5, 4, 1, 399000.00, '1 chuột Logitech'),
(11, 6, 1, 1, 15990000.00, '1 Laptop Asus'),
(12, 6, 4, 2, 399000.00, '2 chuột Logitech');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `otp_codes`
--

CREATE TABLE `otp_codes` (
  `id` int(11) NOT NULL,
  `phone_number` varchar(20) NOT NULL,
  `otp_code` varchar(10) NOT NULL,
  `expires_at` datetime NOT NULL,
  `verified` tinyint(1) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `products`
--

CREATE TABLE `products` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `price` decimal(10,2) NOT NULL,
  `image` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `category_id` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `products`
--

INSERT INTO `products` (`id`, `name`, `description`, `price`, `image`, `created_at`, `category_id`) VALUES
(1, 'Laptop Acer Aspire Go AG15 31P 30M4', 'Laptop Acer Aspire Go AG15 31P 30M4 - NX.KRPSV.004 (i3 N305, 8GB, 256GB, Full HD, Win11)', 10790000.00, 'https://cdn.tgdd.vn/Products/Images/44/334997/Slider/vi-vn-acer-aspire-go-ag15-31p-30m4-i3-nxkrpsv004-slider-1.jpg', '2025-07-20 16:04:44', 1),
(2, 'PC Gaming Ryzen 5', 'PC GVN AMD R5-5500/ VGA RTX 3050', 14990000.00, 'https://product.hstatic.net/200000722513/product/luxs_44f7416f99e54134a7820f1168275f5f_1024x1024_756d5d077691485292e2d608fe2c7826_master.png', '2025-07-20 16:04:44', 2),
(3, 'RAM Kingston Fury Beast', 'RAM Kingston Fury Beast 1x8GB 3600 DDR4 RGB (KF436C17BB2A/8)\r\n', 890000.00, 'https://product.hstatic.net/200000722513/product/1001019272_8a27eef0d5f74504bc2a56b99ed1bca3_master.png', '2025-07-20 16:04:44', 3),
(4, 'Ổ cứng di động SSD ADATA SC750', 'Ổ cứng di động SSD ADATA SC750 USB 3.2 Gen 2 1050MB/s 1TB', 1990000.00, 'https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/g/r/group_301_1__1_3.png', '2025-07-20 16:04:44', 3),
(5, 'Laptop Dell Inspiron 15 3520', 'Laptop Dell Inspiron 15 3520 - N5I5057W1 (i5 1235U, 16GB, 512GB, Full HD 120Hz, OfficeHS, Win11)', 15990000.00, 'https://cdn.tgdd.vn/Products/Images/44/333886/Slider/vi-vn-dell-inspiron-15-3520-i5-n5i5057w1-slider-1.jpg', '2025-07-20 16:04:44', 1),
(6, 'MacBook Pro 14 M4', 'MacBook Pro 14 M4 10CPU 10GPU 16GB 512GB | Chính hãng Apple Việt Nam', 37990000.00, 'https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/t/e/text_ng_n_1__6_135.png', '2025-07-20 16:04:44', 1),
(7, 'Laptop Acer Predator Helios 300', 'Laptop Acer Predator Helios 300 PH315-53-770L NH.Q7XSV.002 Core i7-10750H/8GB/512GB PCIE/15.6 IPS 144HZ/VGA 6GB', 32990000.00, 'https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/l/a/laptop-acer-predator-helios-300_2_.jpg', '2025-07-20 16:04:44', 1),
(8, 'Laptop gaming Dell Alienware M15', 'Laptop gaming Dell Alienware M15 R6 P109F001CBL', 44990000.00, 'https://product.hstatic.net/200000722513/product/cbl_3c7efadff4d044ed9365ed0795268b21_d82e65828c4d47e69e572c8ae3a98ee9_master.png', '2025-07-20 16:04:44', 1),
(9, 'Laptop gaming Acer Nitro Lite 16', 'Laptop gaming Acer Nitro Lite 16 NL16 71G 71UJ', 23490000.00, 'https://product.hstatic.net/200000722513/product/acer-gaming-nitro-lite-16-nl16-7_b9c923301cac40ec96fdf625748b97ff_master.png', '2025-07-20 16:04:44', 1),
(10, 'Laptop Lenovo Gaming', 'Laptop Lenovo Gaming LOQ E 15IAX9E i5 12450HX/16GB/512GB/15.6\"FHD/RTX 3050 6GB/Win 11', 18.79, NULL, '2025-08-18 03:28:13', NULL);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `product_images`
--

CREATE TABLE `product_images` (
  `id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `image_url` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `product_images`
--

INSERT INTO `product_images` (`id`, `product_id`, `image_url`) VALUES
(1, 1, 'https://cdnv2.tgdd.vn/mwg-static/tgdd/Products/Images/44/334997/acer-aspire-go-ag15-31p-30m4-i3-nxkrpsv004-1-638766068919759967-750x500.jpg'),
(2, 1, 'https://cdnv2.tgdd.vn/mwg-static/tgdd/Products/Images/44/334997/acer-aspire-go-ag15-31p-30m4-i3-nxkrpsv004-2-638766068928210106-750x500.jpg'),
(3, 1, 'https://cdnv2.tgdd.vn/mwg-static/tgdd/Products/Images/44/334997/acer-aspire-go-ag15-31p-30m4-i3-nxkrpsv004-3-638766068934501284-750x500.jpg'),
(4, 2, 'https://product.hstatic.net/200000722513/product/post-02_04ab15995a4f4763bfcec7dde112b693_master.jpg'),
(5, 2, 'https://product.hstatic.net/200000722513/product/post-05_2871751a822745ada71de9daf5ed1137_master.jpg'),
(6, 2, 'https://product.hstatic.net/200000722513/product/post-06_332a0837c72b450494a49fca1dd5bef4_master.jpg'),
(7, 2, 'https://product.hstatic.net/200000722513/product/post-08_bb9b581f9f244cc8850eec4133d70fbc_master.jpg'),
(8, 3, 'https://product.hstatic.net/200000722513/product/product_299311_1f5714eaf0954c6d9e43b914a4ccf55d_master.png'),
(9, 3, 'https://product.hstatic.net/200000722513/product/product_299310_f2ea995ddd904834b984c2e34e788736_master.png'),
(10, 4, 'https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/t/e/text_ng_n_4__6_104_1.png'),
(11, 4, 'https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/t/e/text_ng_n_1__6_106_1.png'),
(12, 4, 'https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/t/e/text_ng_n_3__5_109_1.png'),
(13, 4, 'https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/t/e/text_ng_n_6__2_140_1.png'),
(14, 5, 'https://cdnv2.tgdd.vn/mwg-static/tgdd/Products/Images/44/333886/dell-inspiron-15-3520-i5-n5i5057w1-2-638724479214886489-750x500.jpg'),
(15, 5, 'https://cdnv2.tgdd.vn/mwg-static/tgdd/Products/Images/44/333886/dell-inspiron-15-3520-i5-n5i5057w1-3-638724479223127456-750x500.jpg'),
(16, 5, 'https://cdnv2.tgdd.vn/mwg-static/tgdd/Products/Images/44/333886/dell-inspiron-15-3520-i5-n5i5057w1-4-638724479231443440-750x500.jpg'),
(17, 5, 'https://cdnv2.tgdd.vn/mwg-static/tgdd/Products/Images/44/333886/dell-inspiron-15-3520-i5-n5i5057w1-7-638724479260927934-750x500.jpg'),
(18, 6, 'https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/m/a/macbook_pro_14_inch_m4_chip_silver_pdp_image_position_2_vn_vi.jpg'),
(19, 6, 'https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/m/a/macbook_pro_14_inch_m4_chip_silver_pdp_image_position_3_vn_vi.jpg'),
(20, 6, 'https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/m/a/macbook_pro_14_inch_m4_chip_silver_pdp_image_position_4_vn_vi.jpg'),
(21, 6, 'https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/m/a/macbook_pro_14_inch_m4_chip_silver_pdp_image_position_5_vn_vi.jpg'),
(22, 7, 'https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/l/a/laptop-acer-predator-helios-300_4_.jpg'),
(23, 7, 'https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/l/a/laptop-acer-predator-helios-300_5_.jpg'),
(24, 7, 'https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/l/a/laptop-acer-predator-helios-300_1_.jpg'),
(25, 7, 'https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/l/a/laptop-acer-predator-helios-300_5-ksp.jpg'),
(26, 8, 'https://product.hstatic.net/200000722513/product/32988db5384c40aa6d51e25665ec51_master_ca3edd654cb2473983fc7ef9ade78539_cb85258d467b48dab74c3658bb115024_master.png'),
(27, 8, 'https://product.hstatic.net/200000722513/product/07ee70de8f47e498a7d9555513ea99_master_c4cd920100294a3ca311e3511f7ff9e2_5336da57ef644799a5ab7edbbee945c1_master.png'),
(28, 8, 'https://product.hstatic.net/200000722513/product/831f0cc8e346de8f57668ae6f3022b_master_8225bb4768f240df997e8065f1f11f2b_1cdf88e4e1664e9c86594e8d442a9fca_master.png'),
(29, 8, 'https://product.hstatic.net/200000722513/product/7ff3f4962648a6ab3f1ce70e261e30_master_ea2f3da96a474019b78e353b81aa8d3f_a91fa4f4e4e44340a12593f890b2254d_master.png'),
(30, 9, 'https://product.hstatic.net/200000722513/product/acer-gaming-nitro-lite-16-nl16-7__1__ae9b903e25a2460486e98f74cf872415_master.png'),
(31, 9, 'https://product.hstatic.net/200000722513/product/acer-gaming-nitro-lite-16-nl16-7__2__719044ae37364350bcaed48356effe92_master.png'),
(32, 9, 'https://product.hstatic.net/200000722513/product/acer-gaming-nitro-lite-16-nl16-7__3__e966aaabd0dc481d9f33dc6c99be5004_master.png'),
(33, 9, 'https://product.hstatic.net/200000722513/product/acer-gaming-nitro-lite-16-nl16-7__4__0bdae3b85618430ba3f9293aa09503d6_master.png');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `email` varchar(100) DEFAULT NULL,
  `google_id` varchar(100) DEFAULT NULL,
  `phone_number` varchar(20) DEFAULT NULL,
  `role` varchar(20) DEFAULT 'user',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `password` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `users`
--

INSERT INTO `users` (`id`, `email`, `google_id`, `phone_number`, `role`, `created_at`, `password`) VALUES
(1, 'qtee@example.com', NULL, NULL, 'customer', '2025-08-17 16:06:43', '$2b$10$h6I.u67VuzqDW4XIL4FzWeq46n8uSUzJrk9TfipK/v9g5VWWaiAn2'),
(2, 'admin@example.com', NULL, NULL, 'admin', '2025-08-18 03:02:30', '$2b$10$ME1kItwDA8HSEkrJQHF3HOBkFqJE8er4enf.4qOIPIa4wL2RUbFQC'),
(3, 'doki2@example.com', NULL, NULL, 'customer', '2025-08-18 03:42:50', '$2b$10$fGErBCLzhVOiQUADEkp/AOEJSLadcFUkw9ocLl2tdqawCImS22jx6'),
(4, 'saptotnghiep@example.com', NULL, NULL, 'customer', '2025-08-18 03:43:22', '$2b$10$5D8sN0.lzsJmFZPcvKfQCeUeWqZyR85rKWjKuSsa.unHvZn8qjEKC');

--
-- Chỉ mục cho các bảng đã đổ
--

--
-- Chỉ mục cho bảng `cart_items`
--
ALTER TABLE `cart_items`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`),
  ADD KEY `product_id` (`product_id`);

--
-- Chỉ mục cho bảng `categories`
--
ALTER TABLE `categories`
  ADD PRIMARY KEY (`id`);

--
-- Chỉ mục cho bảng `orders`
--
ALTER TABLE `orders`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

--
-- Chỉ mục cho bảng `order_items`
--
ALTER TABLE `order_items`
  ADD PRIMARY KEY (`id`),
  ADD KEY `order_id` (`order_id`),
  ADD KEY `product_id` (`product_id`);

--
-- Chỉ mục cho bảng `otp_codes`
--
ALTER TABLE `otp_codes`
  ADD PRIMARY KEY (`id`);

--
-- Chỉ mục cho bảng `products`
--
ALTER TABLE `products`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_category_id` (`category_id`);

--
-- Chỉ mục cho bảng `product_images`
--
ALTER TABLE `product_images`
  ADD PRIMARY KEY (`id`),
  ADD KEY `product_id` (`product_id`);

--
-- Chỉ mục cho bảng `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`),
  ADD UNIQUE KEY `google_id` (`google_id`),
  ADD UNIQUE KEY `phone_number` (`phone_number`);

--
-- AUTO_INCREMENT cho các bảng đã đổ
--

--
-- AUTO_INCREMENT cho bảng `cart_items`
--
ALTER TABLE `cart_items`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `categories`
--
ALTER TABLE `categories`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT cho bảng `orders`
--
ALTER TABLE `orders`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT cho bảng `order_items`
--
ALTER TABLE `order_items`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT cho bảng `otp_codes`
--
ALTER TABLE `otp_codes`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `products`
--
ALTER TABLE `products`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT cho bảng `product_images`
--
ALTER TABLE `product_images`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=34;

--
-- AUTO_INCREMENT cho bảng `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- Các ràng buộc cho các bảng đã đổ
--

--
-- Các ràng buộc cho bảng `cart_items`
--
ALTER TABLE `cart_items`
  ADD CONSTRAINT `cart_items_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`),
  ADD CONSTRAINT `cart_items_ibfk_2` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`);

--
-- Các ràng buộc cho bảng `orders`
--
ALTER TABLE `orders`
  ADD CONSTRAINT `orders_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`);

--
-- Các ràng buộc cho bảng `order_items`
--
ALTER TABLE `order_items`
  ADD CONSTRAINT `order_items_ibfk_1` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`),
  ADD CONSTRAINT `order_items_ibfk_2` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`);

--
-- Các ràng buộc cho bảng `products`
--
ALTER TABLE `products`
  ADD CONSTRAINT `fk_category_id` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`);

--
-- Các ràng buộc cho bảng `product_images`
--
ALTER TABLE `product_images`
  ADD CONSTRAINT `product_images_ibfk_1` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
