USE shopmini;

INSERT INTO categories (name) VALUES
  ('Thời trang'),
  ('Điện tử'),
  ('Gia dụng'),
  ('Phụ kiện');

INSERT INTO products (name, price, image_url, description, stock, category_id) VALUES
  ('Áo thun basic',          150000, '/images/ao-thun.jpg',               'Áo thun cotton 100%, form regular, thấm hút mồ hôi tốt.', 12, 1),
  ('Quần jean slim',         420000, '/images/quan-jean.jpg',             'Quần jean co giãn nhẹ, ống đứng ôm vừa.', 5, 1),
  ('Tai nghe Bluetooth',     690000, '/images/tai-nghe.jpg',              'Tai nghe không dây, pin 20 giờ, kết nối Bluetooth 5.3.', 0, 2),
  ('Bình giữ nhiệt 500ml',   185000, '/images/binh-nuoc.jpg',             'Bình inox 2 lớp, giữ nóng 12 giờ, giữ lạnh 24 giờ.', 20, 3),
  ('Balo laptop 15 inch',    550000, '/images/balo.jpg',                  'Balo chống sốc cho laptop đến 15,6 inch, nhiều ngăn.', 8, 4),
  ('Chuột không dây',        245000, '/images/chuot.jpg',                 'Chuột không dây 2.4 GHz, pin AA dùng khoảng 12 tháng.', 15, 2),
  ('Áo khoác kaki',          380000, '/images/ao-khoac-kaki.jpg',         'Áo khoác kaki dày dặn, đứng form, chống nắng và giữ ấm tốt.', 10, 1),
  ('Giày sneaker',           520000, '/images/giay-sneaker.jpg',          'Giày sneaker thể thao đế êm, thoáng khí, dễ phối đồ.', 7, 1),
  ('Bình giữ nhiệt inox',    240000, '/images/binh-giu-nhiet.jpg',        'Bình giữ nhiệt inox 304 hai lớp cách nhiệt, dung tích 750ml, giữ nóng lạnh lên đến 12 giờ, nắp bật chống tràn tiện lợi.', 15, 3),
  ('Ấm đun siêu tốc',        350000, '/images/am-sieu-toc.jpg',           'Công suất 1800W đun sôi nhanh trong 4 phút, dung tích 1.8L, ruột inox nguyên khối an toàn, tự động ngắt điện khi nước sôi.', 4, 3),
  ('Đèn bàn học',            290000, '/images/den-ban-hoc.jpg',           'Ánh sáng tự nhiên không nhấp nháy bảo vệ mắt, 3 chế độ màu tùy chỉnh, thân đèn gập gọn linh hoạt.', 10, 3),
  ('Tai nghe Bluetooth',     650000, '/images/tai-nghe-bluetooth.jpg',    'Công nghệ chống ồn chủ động ANC, âm bass mạnh mẽ, thời lượng pin sử dụng liên tục 24 giờ kèm hộp sạc.', 12, 2),
  ('Chuột không dây rapoo',  250000, '/images/chuot-khong-day-rapoo.jpg', 'Thiết kế công thái học ôm tay, nút bấm giảm tiếng ồn 90%, kết nối không dây 2.4GHz ổn định trong phạm vi 10m.', 20, 2),
  ('Loa Bluetooth mini',     450000, '/images/loa-bluetooth.jpg',         'Chuẩn kháng nước IPX7, âm thanh vòm 360 độ sống động, kích thước nhỏ gọn có dây đeo tiện mang theo dã ngoại.', 3, 2),
  ('Sạc dự phòng',           280000, '/images/sac-du-phong.jpg',          'Hỗ trợ sạc nhanh hai chiều 22.5W qua cổng Type-C, 10000mAh, tích hợp màn hình LED hiển thị phần trăm pin chính xác.', 9, 2);