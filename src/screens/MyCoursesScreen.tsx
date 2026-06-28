import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Platform,
} from 'react-native';

// ─── Colour tokens ────────────────────────────────────────────────────────────
const C = {
  white: '#FFFFFF',
  navy: '#1A1A2E',
  orange: '#FF6B35',
  blue: '#4A90E2',
  purple: '#7B68EE',
  textPrimary: '#1A1A2E',
  textSub: '#888888',
};

const STATUS_BAR_HEIGHT =
  Platform.OS === 'android' ? StatusBar.currentHeight ?? 24 : 0;

type FilterTab = 'All' | 'In Progress' | 'Completed';

// ─── Static data ──────────────────────────────────────────────────────────────
const COURSES = [
  {
    id: '1',
    title: 'Mathematics Fundamentals',
    lessons: 12,
    instructor: 'Dr. Ahmed Khan',
    progress: 45,
    color: C.orange,
    icon: '⊞',
    status: 'In Progress' as FilterTab,
  },
  {
    id: '2',
    title: 'English for Beginners',
    lessons: 9,
    instructor: 'Ms. Sarah Johnson',
    progress: 20,
    color: C.purple,
    icon: 'Aa',
    status: 'In Progress' as FilterTab,
  },
  {
    id: '3',
    title: 'Introduction to Physics',
    lessons: 16,
    instructor: 'Dr. Sarah Mitchell',
    progress: 60,
    color: C.blue,
    icon: '⚗',
    status: 'In Progress' as FilterTab,
  },
];

// ─── Sub-components ───────────────────────────────────────────────────────────
const FilterPill = ({
  label,
  active,
  onPress,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
}) => (
  <TouchableOpacity
    style={[styles.filterPill, active && styles.filterPillActive]}
    onPress={onPress}
  >
    <Text
      style={[styles.filterPillText, active && styles.filterPillTextActive]}
    >
      {label}
    </Text>
  </TouchableOpacity>
);

const CourseCard = ({ item }: { item: (typeof COURSES)[0] }) => (
  <View style={styles.courseCard}>
    <View style={[styles.cardHeader, { backgroundColor: item.color }]}>
      <View style={styles.cardIconBox}>
        <Text style={styles.cardIcon}>{item.icon}</Text>
      </View>
      <View style={styles.bookmarkBox}>
        <Text style={styles.bookmarkIcon}>🔖</Text>
      </View>
      <View style={styles.cardHeaderText}>
        <Text style={styles.cardTitle}>{item.title}</Text>
        <Text style={styles.cardLessons}>{item.lessons} lessons</Text>
      </View>
    </View>
    <View style={styles.cardFooter}>
      <Text style={styles.cardInstructor}>{item.instructor}</Text>
      <Text style={[styles.cardPct, { color: item.color }]}>
        {item.progress}%
      </Text>
    </View>
    <View style={styles.progressTrack}>
      <View
        style={[
          styles.progressBar,
          { width: `${item.progress}%` as any, backgroundColor: item.color },
        ]}
      />
    </View>
  </View>
);

// ─── Bottom Tab ───────────────────────────────────────────────────────────────
const BottomTab = ({ active = 'My Courses' }: { active?: string }) => {
  const tabs = [
    { label: 'Home', icon: '⌂' },
    { label: 'Search', icon: '⌕' },
    { label: 'My Courses', icon: '📖' },
    { label: 'Profile', icon: '👤' },
  ];
  return (
    <View style={styles.bottomTab}>
      {tabs.map(t => (
        <TouchableOpacity key={t.label} style={styles.tabItem}>
          <View style={t.label === active ? styles.tabActiveBox : null}>
            <Text
              style={[
                styles.tabIcon,
                t.label === active && styles.tabIconActive,
              ]}
            >
              {t.icon}
            </Text>
          </View>
          <Text
            style={[
              styles.tabLabel,
              t.label === active && styles.tabLabelActive,
            ]}
          >
            {t.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

// ─── Screen ───────────────────────────────────────────────────────────────────
export default function MyCoursesScreen() {
  const [activeFilter, setActiveFilter] = useState<FilterTab>('All');
  const filterTabs: FilterTab[] = ['All', 'In Progress', 'Completed'];

  const filtered =
    activeFilter === 'All'
      ? COURSES
      : activeFilter === 'Completed'
      ? COURSES.filter(c => c.progress === 100)
      : COURSES.filter(c => c.progress < 100);

  return (
    <View style={styles.root}>
      <StatusBar backgroundColor={C.white} barStyle="dark-content" />
      <SafeAreaView style={styles.safe}>
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.pageHeader}>
            <Text style={styles.pageTitle}>My Courses</Text>
            <Text style={styles.pageSub}>Your enrolled courses</Text>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filterRow}
          >
            {filterTabs.map(tab => (
              <FilterPill
                key={tab}
                label={tab}
                active={activeFilter === tab}
                onPress={() => setActiveFilter(tab)}
              />
            ))}
          </ScrollView>

          <View style={styles.cardList}>
            {filtered.length === 0 ? (
              <Text style={styles.emptyText}>
                No courses in this category yet.
              </Text>
            ) : (
              filtered.map(item => <CourseCard key={item.id} item={item} />)
            )}
          </View>

          <View style={{ height: 16 }} />
        </ScrollView>

        <BottomTab active="My Courses" />
      </SafeAreaView>
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F7F7F7', paddingTop: STATUS_BAR_HEIGHT },
  safe: { flex: 1, backgroundColor: '#F7F7F7' },
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: 16 },

  pageHeader: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
    backgroundColor: '#F7F7F7',
  },
  pageTitle: { fontWeight: '800', fontSize: 26, color: C.textPrimary },
  pageSub: { color: C.textSub, fontSize: 14, marginTop: 4 },

  filterRow: {
    paddingHorizontal: 20,
    paddingBottom: 20,
    gap: 10,
    flexDirection: 'row',
  },
  filterPill: {
    paddingHorizontal: 18,
    paddingVertical: 9,
    borderRadius: 22,
    backgroundColor: '#E8E8E8',
  },
  filterPillActive: { backgroundColor: C.navy },
  filterPillText: { fontSize: 13, color: C.textPrimary, fontWeight: '500' },
  filterPillTextActive: { color: C.white, fontWeight: '700' },

  cardList: { paddingHorizontal: 20, gap: 16 },

  courseCard: {
    backgroundColor: C.white,
    borderRadius: 18,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  cardHeader: { padding: 18, minHeight: 100, justifyContent: 'flex-end' },
  cardIconBox: {
    position: 'absolute',
    top: 14,
    left: 14,
    width: 38,
    height: 38,
    backgroundColor: 'rgba(255,255,255,0.25)',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardIcon: { color: C.white, fontSize: 18 },
  bookmarkBox: {
    position: 'absolute',
    top: 14,
    right: 14,
    width: 34,
    height: 34,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bookmarkIcon: { fontSize: 16 },
  cardHeaderText: { marginTop: 38 },
  cardTitle: { color: C.white, fontWeight: '700', fontSize: 17 },
  cardLessons: { color: 'rgba(255,255,255,0.85)', fontSize: 12, marginTop: 3 },

  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 4,
  },
  cardInstructor: { color: C.textSub, fontSize: 13 },
  cardPct: { fontWeight: '700', fontSize: 13 },
  progressTrack: {
    height: 4,
    backgroundColor: '#ECECEC',
    marginHorizontal: 16,
    marginBottom: 14,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressBar: { height: 4, borderRadius: 2 },

  emptyText: {
    textAlign: 'center',
    color: C.textSub,
    fontSize: 14,
    marginTop: 40,
  },

  bottomTab: {
    flexDirection: 'row',
    backgroundColor: C.white,
    borderTopWidth: 1,
    borderTopColor: '#EFEFEF',
    paddingTop: 10,
    paddingBottom: 20,
    paddingHorizontal: 10,
  },
  tabItem: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  tabActiveBox: {
    backgroundColor: C.navy,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 6,
    marginBottom: 2,
  },
  tabIcon: { fontSize: 20, color: C.textSub },
  tabIconActive: { color: C.white },
  tabLabel: { fontSize: 10, color: C.textSub, marginTop: 2 },
  tabLabelActive: { color: C.navy, fontWeight: '600' },
});
