import React, { useState, useEffect } from 'react';

import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  StatusBar,
} from 'react-native';

import { fetchCourses } from './src/api/coursesApi';
import CourseCard from './src/components/CourseCard';

export default function App() {
  // Các state của ứng dụng
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // Hàm tải dữ liệu
  const loadCourses = async () => {
    setLoading(true);
    setError('');

    try {
      const data = await fetchCourses();
      setCourses(data);
    } catch (err) {
      setError(
        'Không thể kết nối. Vui lòng kiểm tra Internet.'
      );
    } finally {
      setLoading(false);
    }
  };

  // Tự động tải dữ liệu khi mở ứng dụng
  useEffect(() => {
    loadCourses();
  }, []);

  // Tìm kiếm học liệu
  const filteredCourses = courses.filter((course) => {
    const keyword = searchQuery.toLowerCase();

    return (
      course.title.toLowerCase().includes(keyword) ||
      course.body.toLowerCase().includes(keyword)
    );
  });

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#111827"
      />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerIcon}>🎓</Text>

        <View style={styles.headerInfo}>
          <Text style={styles.headerTitle}>
            TH02 - Ứng dụng
          </Text>

          <Text style={styles.headerTitle}>
            danh sách khóa học
          </Text>

          <Text style={styles.headerSubtitle}>
            Dữ liệu được lấy từ REST API
          </Text>
        </View>
      </View>

      {/* Nội dung */}
      <View style={styles.content}>

        {/* Ô tìm kiếm */}
        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>⌕</Text>

          <TextInput
            style={styles.searchInput}
            placeholder="Nhập từ khóa tìm kiếm..."
            placeholderTextColor="#64748B"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Thống kê */}
        <View style={styles.statBox}>
          <Text style={styles.statIcon}>📚</Text>

          <Text style={styles.statText}>
            Tìm thấy{' '}
            <Text style={styles.statNumber}>
              {filteredCourses.length}
            </Text>
            {' '}khóa học phù hợp
          </Text>
        </View>

        {/* Đang tải */}
        {loading && (
          <View style={styles.center}>
            <ActivityIndicator
              size="large"
              color="#60A5FA"
            />

            <Text style={styles.message}>
              Đang tải dữ liệu...
            </Text>
          </View>
        )}

        {/* Thông báo lỗi */}
        {!loading && error !== '' && (
          <View style={styles.center}>
            <Text style={styles.errorText}>
              {error}
            </Text>

            <TouchableOpacity
              style={styles.button}
              onPress={loadCourses}
              disabled={loading}
            >
              <Text style={styles.buttonText}>
                Thử tải lại
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Danh sách học liệu */}
        {!loading && error === '' && (
          <FlatList
            data={filteredCourses}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <CourseCard course={item} />
            )}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
            ListEmptyComponent={
              <Text style={styles.emptyText}>
                Không tìm thấy học liệu phù hợp.
              </Text>
            }
          />
        )}

        {/* Nút tải lại */}
        {!loading && error === '' && (
          <TouchableOpacity
            style={styles.button}
            onPress={loadCourses}
            disabled={loading}
          >
            <Text style={styles.buttonText}>
              ↻  Tải lại dữ liệu
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

// Định dạng giao diện
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },

  header: {
    backgroundColor: '#111827',
    paddingTop: 65,
    paddingBottom: 35,
    paddingHorizontal: 22,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#334155',
  },

  headerIcon: {
    fontSize: 48,
    marginRight: 15,
  },

  headerInfo: {
    flex: 1,
  },

  headerTitle: {
    color: '#F8FAFC',
    fontSize: 21,
    fontWeight: 'bold',
  },

  headerSubtitle: {
    color: '#94A3B8',
    fontSize: 13,
    marginTop: 8,
  },

  content: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 20,
  },

  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E293B',
    borderRadius: 14,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#334155',
    marginBottom: 16,
  },

  searchIcon: {
    fontSize: 27,
    color: '#94A3B8',
    marginRight: 10,
  },

  searchInput: {
    flex: 1,
    height: 52,
    fontSize: 15,
    color: '#F8FAFC',
  },

  statBox: {
    backgroundColor: '#1E3A5F',
    padding: 14,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },

  statIcon: {
    fontSize: 23,
    marginRight: 10,
  },

  statText: {
    fontSize: 14,
    color: '#BFDBFE',
  },

  statNumber: {
    fontWeight: 'bold',
    fontSize: 17,
    color: '#60A5FA',
  },

  listContent: {
    paddingBottom: 10,
  },

  center: {
    alignItems: 'center',
    padding: 25,
  },

  message: {
    marginTop: 12,
    fontSize: 15,
    color: '#CBD5E1',
  },

  errorText: {
    color: '#F87171',
    textAlign: 'center',
    marginBottom: 15,
  },

  emptyText: {
    textAlign: 'center',
    color: '#94A3B8',
    padding: 25,
  },

  button: {
    backgroundColor: '#2563EB',
    padding: 15,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 15,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});