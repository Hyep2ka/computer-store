Đây là project website bán laptop và linh kiện điện tử, phục vụ học tập và demo đồ án.  
Project áp dụng các design patterns (Strategy, Decorator, Singleton, State, Observer )

## Công nghệ sử dụng
- Frontend: ReactJS
- Backend: NodeJS + Express
- Database: MySQL (quản lý bằng phpMyAdmin)
- Xác thực: JWT

## Hướng dẫn chạy project
1. Import database từ file `computer_store.sql` trong `source`
2. Cài đặt backend:
   	```bash
   	cd source/backend
   	npm install
   	npm start
3. Cài đặt frontend:
	cd source/frontend
	npm install
	npm start
4. Truy cập http://localhost:3000 để xem giao diện

##Thông tin đăng nhập demo
Admin: admin@example.com / rootrootroot
User: qtee@example.com / 123321

##Chức năng chính
Xem, lọc sản phẩm theo danh mục
Tìm kiếm sản phẩm
Xem chi tiết sản phẩm
Thêm sản phẩm vào giỏ hàng
Áp dụng các design patterns trong xử lý logic và UI