const API_URL = 'https://jsonplaceholder.typicode.com/posts';

// Hàm lấy danh sách học liệu từ API
export const fetchCourses = async () => {
  const response = await fetch(API_URL);

  // Kiểm tra phản hồi từ máy chủ
  if (!response.ok) {
    throw new Error('Không thể tải dữ liệu từ máy chủ');
  }

  // Chuyển dữ liệu JSON
  const data = await response.json();

  return data;
};