# TH02 — Ứng dụng danh sách khóa học sử dụng REST API

## 1. Mô tả ứng dụng

Ứng dụng sử dụng REST API để lấy dữ liệu bài viết mẫu từ máy chủ JSONPlaceholder. Sau khi nhận dữ liệu, ứng dụng hiển thị danh sách trên giao diện điện thoại.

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

## 4. Các chức năng chính

**4.1. Lấy dữ liệu từ API**

Sử dụng `fetch()` kết hợp `async/await` để gửi yêu cầu đến máy chủ và nhận dữ liệu JSON.

**4.2. Hiển thị dữ liệu**

Sử dụng `FlatList` để hiển thị danh sách bài viết trên màn hình.

**4.3. Tìm kiếm**

Sử dụng `TextInput` để nhận từ khóa và `filter()` để lọc dữ liệu theo tiêu đề hoặc nội dung.

**4.4. Trạng thái tải dữ liệu**

Sử dụng `ActivityIndicator` để thông báo cho người dùng khi ứng dụng đang tải dữ liệu.

**4.5. Xử lý lỗi và tải lại**

Ứng dụng hiển thị thông báo khi không thể kết nối đến API và cung cấp nút để người dùng thử tải lại dữ liệu.

## 5. Hướng dẫn cài đặt và chạy

Bước 1: Mở thư mục dự án bằng Visual Studio Code.

Bước 2: Mở Terminal và cài đặt các thư viện:

```bash
npm install
```

Bước 3: Khởi động ứng dụng:

```bash
npx expo start --tunnel
```

Bước 4: Mở Expo Go trên điện thoại và quét mã QR để chạy ứng dụng.

## 6. Kết quả thực hiện

Ứng dụng đã được xây dựng với các chức năng:
- Kết nối và lấy dữ liệu từ REST API.
- Hiển thị danh sách bài viết.
- Tìm kiếm theo tiêu đề và nội dung.
- Tải lại dữ liệu.
- Thông báo lỗi khi kết nối thất bại.

## 7. Giao diện ứng dụng

Các hình ảnh nằm trong thư mục screenshots.
