# TH02 — Ứng dụng danh sách khóa học sử dụng REST API

## 1. Giới thiệu

Tên bài thực hành: TH02 – Ứng dụng danh sách khóa học sử dụng REST API.

Người dùng có thể nhập từ khóa để tìm kiếm theo tiêu đề hoặc nội dung bài viết. Ngoài ra, ứng dụng còn hỗ trợ tải lại dữ liệu và thông báo khi xảy ra lỗi kết nối.

## 2. Công nghệ và thư viện

- React Native: Xây dựng giao diện ứng dụng.
- Expo: Chạy và kiểm tra ứng dụng trên thiết bị di động.
- JavaScript: Xử lý dữ liệu và chức năng.
- Fetch API: Gửi yêu cầu lấy dữ liệu từ máy chủ.
- useState: Quản lý trạng thái ứng dụng.
- useEffect: Tự động tải dữ liệu khi mở ứng dụng.
- FlatList: Hiển thị danh sách dữ liệu.
- TextInput: Nhập từ khóa tìm kiếm.
- ActivityIndicator: Hiển thị trạng thái tải dữ liệu.

## 3. Nguồn dữ liệu

API được sử dụng:

https://jsonplaceholder.typicode.com/posts

Dữ liệu nhận được gồm các trường:
- `id`: Mã bài viết.
- `title`: Tiêu đề bài viết.
- `body`: Nội dung bài viết.

## 4. Hướng dẫn cài đặt và chạy

Bước 1: Mở thư mục dự án bằng Visual Studio Code.

Bước 2: Mở Terminal và cài đặt các thư viện:

```bash
npm install
```

Bước 3: Khởi động ứng dụng:

```bash
npx expo start
```

Bước 4: Mở Expo Go trên điện thoại và quét mã QR để chạy ứng dụng.

## 5. Kết quả thực hiện

Ứng dụng đã được xây dựng với các chức năng:
- Kết nối và lấy dữ liệu từ REST API.
- Hiển thị danh sách bài viết.
- Tìm kiếm theo tiêu đề và nội dung.
- Tải lại dữ liệu.
- Thông báo lỗi khi kết nối thất bại.

## 6. Ghi chú thực hành với PLAI

Trong quá trình thực hiện bài thực hành, em gặp khó khăn khi kết nối ứng dụng React Native với API và xử lý dữ liệu trả về.

Sau khi hỏi PLAI và nhận được gợi ý, em đã tìm hiểu cách gửi yêu cầu API, xử lý dữ liệu JSON và cập nhật dữ liệu lên giao diện ứng dụng.

Qua bài thực hành, em hiểu rõ hơn cách sử dụng React Native, Expo và API để xây dựng ứng dụng có khả năng trao đổi dữ liệu với máy chủ.

## 7. Hình ảnh minh họa

Các ảnh chụp màn hình ứng dụng được lưu trong thư mục `screenshots/`.

| Hình ảnh | Nội dung |
|---|---|
| `01-home.jpg` | Màn hình chính |
| `02-add-task.jpg` | Trạng thái tải dữ liệu |
| `03-edit-task.jpg` | Màn hình hiển thị dữ liệu API |
| `04-completed-task.jpg` | Màn hình thông báo lỗi |
