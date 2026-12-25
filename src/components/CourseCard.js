import React from 'react';

import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

export default function CourseCard({ course }) {
  return (
    <View style={styles.courseCard}>
      <View style={styles.numberCircle}>
        <Text style={styles.numberText}>
          {course.id}
        </Text>
      </View>

      <View style={styles.courseInfo}>
        <Text style={styles.courseTitle}>
          {course.title}
        </Text>

        <Text style={styles.courseBody} numberOfLines={3}>
          {course.body}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  courseCard: {
    flexDirection: 'row',
    backgroundColor: '#1E293B',
    padding: 16,
    borderRadius: 18,
    marginBottom: 13,
    borderWidth: 1,
    borderColor: '#334155',
  },

  numberCircle: {
    width: 43,
    height: 43,
    borderRadius: 22,
    backgroundColor: '#1E3A5F',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 13,
  },

  numberText: {
    color: '#60A5FA',
    fontSize: 18,
    fontWeight: 'bold',
  },

  courseInfo: {
    flex: 1,
  },

  courseTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#F8FAFC',
    marginBottom: 8,
  },

  courseBody: {
    fontSize: 13,
    lineHeight: 19,
    color: '#94A3B8',
  },
});