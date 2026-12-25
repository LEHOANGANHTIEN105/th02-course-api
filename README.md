# TH02 — Ứng dụng danh sách khóa học sử dụng REST API

## 1. Công nghệ sử dụng

- React Native
- Expo
- JavaScript
- React Hooks (`useState`, `useEffect`)
- Fetch API
- FlatList

## 3. API sử dụng

Ứng dụng lấy dữ liệu từ API:

https://jsonplaceholder.typicode.com/posts

API trả về danh sách dữ liệu mẫu gồm các trường:

- `id`: Mã bài viết.
- `title`: Tiêu đề.
- `body`: Nội dung.

**Lưu ý:** API JSONPlaceholder cung cấp dữ liệu bài viết mẫu, được sử dụng để minh họa chức năng hiển thị danh sách khóa học.

## 4. Chức năng chính

- **Tải dữ liệu:** Sử dụng `fetch()` kết hợp `async/await` để lấy dữ liệu từ API.
- **Hiển thị danh sách:** Sử dụng `FlatList` để hiển thị dữ liệu.
- **Tìm kiếm:** Tìm kiếm theo tiêu đề và nội dung.
- **Trạng thái tải:** Sử dụng `ActivityIndicator` khi đang tải dữ liệu.
- **Xử lý lỗi:** Hiển thị thông báo khi không thể tải dữ liệu.
- **Tải lại dữ liệu:** Cho phép người dùng thử tải dữ liệu lại khi cần.
- **Component tái sử dụng:** Tách giao diện từng mục dữ liệu thành component `CourseCard`.
- **Giao diện Dark Mode:** Sử dụng tông màu tối để tạo giao diện hiện đại, dễ nhìn.

## 5. Cấu trúc thư mục

```text
th02-course-api/
├── App.js
├── index.js
├── app.json
├── package.json
├── README.md
└── src/
    ├── api/
    │   └── coursesApi.js
    └── components/
        └── CourseCard.js
```

### Mô tả các file

| File | Chức năng |
|---|---|
| `App.js` | Màn hình chính, quản lý trạng thái và hiển thị danh sách |
| `index.js` | Khởi chạy ứng dụng Expo |
| `coursesApi.js` | Gọi API và lấy dữ liệu |
| `CourseCard.js` | Component hiển thị từng mục dữ liệu |
| `app.json` | Cấu hình ứng dụng Expo |
| `package.json` | Quản lý thông tin và thư viện của dự án |

## 6. Cài đặt và chạy ứng dụng

### Bước 1: Cài đặt thư viện

Mở Terminal tại thư mục dự án và chạy:

```bash
npm install
```

### Bước 2: Khởi động ứng dụng

```bash
npx expo start
```

### Bước 3: Mở ứng dụng

- Cài đặt Expo Go trên điện thoại.
- Đảm bảo điện thoại và máy tính kết nối cùng mạng Wi-Fi.
- Quét mã QR hiển thị trong Terminal hoặc trình duyệt bằng Expo Go.

## 7. Kết quả thực hiện

Ứng dụng có thể:

- Lấy dữ liệu từ API JSONPlaceholder.
- Hiển thị danh sách dữ liệu trên giao diện.
- Tìm kiếm theo tiêu đề và nội dung.
- Hiển thị trạng thái đang tải.
- Thông báo lỗi khi tải dữ liệu thất bại.
- Cho phép tải lại dữ liệu.

## 8. Kết luận

Qua bài thực hành TH02, em đã làm quen với cách gọi API trong React Native bằng Fetch API, sử dụng `async/await`, quản lý trạng thái bằng React Hooks và hiển thị danh sách dữ liệu bằng FlatList.

Bên cạnh đó, em cũng thực hành cách chia nhỏ component, xử lý trạng thái tải dữ liệu, thông báo lỗi và xây dựng giao diện ứng dụng.
