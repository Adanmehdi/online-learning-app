import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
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
  bg: '#F5F5F5',
  textPrimary: '#1A1A2E',
  textSub: '#888888',
  pill: '#EEEEEE',
};

const STATUS_BAR_HEIGHT = Platform.OS === 'android' ? (StatusBar.currentHeight ?? 24) : 0;

// ─── Static data ──────────────────────────────────────────────────────────────
const CATEGORIES = ['Recent', 'design', 'economy', 'science', 'math'];

const FEATURED = [
  { id: '1', title: 'Math', lessons: 12, color: C.orange, icon: '⊞' },
  { id: '2', title: 'Science', lessons: 16, color: C.blue, icon: '⚗' },
];

const ONGOING = [
  {
    id: '1',
    title: 'Customer Journey Maps',
    instructor: 'Harry Monrone',
    lessons: 8,
    progress: 35,
    color: C.purple,
    icon: '🗺',
  },
  {
    id: '2',
    title: 'Time Management',
    instructor: 'Kate Woody',
    lessons: 8,
    progress: 15,
    color: C.orange,
    icon: '⏰',
  },
];

// ─── Sub-components ───────────────────────────────────────────────────────────
const CategoryPill = ({ label, active }: { label: string; active?: boolean }) => (
  <TouchableOpacity style={[styles.pill, active && styles.pillActive]}>
    <Text style={[styles.pillText, active && styles.pillTextActive]}>{label}</Text>
  </TouchableOpacity>
);

const FeaturedCard = ({
  item,
}: {
  item: { title: string; lessons: number; color: string; icon: string };
}) => (
  <TouchableOpacity style={[styles.featuredCard, { backgroundColor: item.color }]}>
    <TouchableOpacity style={styles.heartBtn}>
      <Text style={styles.heartIcon}>♡</Text>
    </TouchableOpacity>
    <View style={styles.featuredIconBox}>
      <Text style={styles.featuredIcon}>{item.icon}</Text>
    </View>
    <Text style={styles.featuredTitle}>{item.title}</Text>
    <Text style={styles.featuredSub}>{item.lessons} lessons</Text>
  </TouchableOpacity>
);

const OngoingCard = ({ item }: { item: typeof ONGOING[0] }) => (
  <View style={styles.ongoingCard}>
    <View style={[styles.ongoingIconBox, { backgroundColor: item.color + '20' }]}>
      <Text style={styles.ongoingIcon}>{item.icon}</Text>
    </View>
    <View style={styles.ongoingInfo}>
      <Text style={styles.ongoingTitle}>{item.title}</Text>
      <Text style={styles.ongoingSub}>
        {item.instructor} • {item.lessons} lessons
      </Text>
      <View style={styles.progressTrack}>
        <View
          style={[
            styles.progressBar,
            { width: `${item.progress}%` as any, backgroundColor: item.color },
          ]}
        />
      </View>
    </View>
    <Text style={[styles.progressPct, { color: item.color }]}>{item.progress}%</Text>
  </View>
);

// ─── Bottom Tab Bar ───────────────────────────────────────────────────────────
const BottomTab = ({ active = 'Home' }: { active?: string }) => {
  const tabs = [
    { label: 'Home', icon: '⌂' },
    { label: 'Search', icon: '⌕' },
    { label: 'My Courses', icon: '📖' },
    { label: 'Profile', icon: '👤' },
  ];
  return (
    <View style={styles.bottomTab}>
      {tabs.map((t) => (
        <TouchableOpacity key={t.label} style={styles.tabItem}>
          <View style={t.label === active ? styles.tabActiveBox : null}>
            <Text style={[styles.tabIcon, t.label === active && styles.tabIconActive]}>
              {t.icon}
            </Text>
          </View>
          <Text style={[styles.tabLabel, t.label === active && styles.tabLabelActive]}>
            {t.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

// ─── Screen ───────────────────────────────────────────────────────────────────
export default function HomeScreen() {
  const [search, setSearch] = useState('');

  return (
    <View style={styles.root}>
      <StatusBar backgroundColor={C.white} barStyle="dark-content" />
      <SafeAreaView style={styles.safe}>
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>A</Text>
            </View>
            <View style={styles.headerGreet}>
              <Text style={styles.greetSub}>Good morning,</Text>
              <Text style={styles.greetName}>Adan</Text>
            </View>
            <TouchableOpacity style={styles.bellBtn}>
              <Text style={styles.bellIcon}>🔔</Text>
            </TouchableOpacity>
          </View>

          {/* Search */}
          <View style={styles.searchRow}>
            <View style={styles.searchBox}>
              <Text style={styles.searchIcon}>🔍</Text>
              <TextInput
                style={styles.searchInput}
                placeholder="Search courses"
                placeholderTextColor={C.textSub}
                value={search}
                onChangeText={setSearch}
              />
            </View>
            <TouchableOpacity style={styles.filterBtn}>
              <Text style={styles.filterIcon}>⚙</Text>
            </TouchableOpacity>
          </View>

          {/* Categories */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.pillRow}
            contentContainerStyle={{ paddingHorizontal: 20 }}
          >
            {CATEGORIES.map((cat, i) => (
              <CategoryPill key={cat} label={cat} active={i === 0} />
            ))}
          </ScrollView>

          {/* Featured */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Featured courses</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>See all</Text>
            </TouchableOpacity>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 20, gap: 14 }}
          >
            {FEATURED.map((item) => (
              <FeaturedCard key={item.id} item={item} />
            ))}
          </ScrollView>

          {/* Ongoing */}
          <Text style={[styles.sectionTitle, { marginHorizontal: 20, marginTop: 24, marginBottom: 12 }]}>
            Ongoing
          </Text>
          <View style={{ paddingHorizontal: 20 }}>
            {ONGOING.map((item) => (
              <OngoingCard key={item.id} item={item} />
            ))}
          </View>

          <View style={{ height: 16 }} />
        </ScrollView>

        <BottomTab active="Home" />
      </SafeAreaView>
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: C.white,
    paddingTop: STATUS_BAR_HEIGHT,
  },
  safe: { flex: 1, backgroundColor: C.white },
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: 16 },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: C.purple,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: { color: C.white, fontWeight: '700', fontSize: 16 },
  headerGreet: { flex: 1, marginLeft: 12 },
  greetSub: { color: C.textSub, fontSize: 12 },
  greetName: { color: C.textPrimary, fontWeight: '700', fontSize: 18 },
  bellBtn: { padding: 6 },
  bellIcon: { fontSize: 22 },

  // Search
  searchRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    alignItems: 'center',
    gap: 10,
    marginBottom: 16,
  },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#F0F0F0',
    borderRadius: 12,
    alignItems: 'center',
    paddingHorizontal: 14,
    height: 48,
  },
  searchIcon: { fontSize: 16, marginRight: 8, color: C.textSub },
  searchInput: { flex: 1, fontSize: 14, color: C.textPrimary },
  filterBtn: {
    width: 48,
    height: 48,
    backgroundColor: C.navy,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterIcon: { color: C.white, fontSize: 18 },

  // Pills
  pillRow: { marginBottom: 22 },
  pill: {
    backgroundColor: C.pill,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 10,
  },
  pillActive: { backgroundColor: C.navy },
  pillText: { color: C.textPrimary, fontSize: 13 },
  pillTextActive: { color: C.white, fontWeight: '600' },

  // Section headers
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 14,
  },
  sectionTitle: { fontWeight: '700', fontSize: 17, color: C.textPrimary },
  seeAll: { color: C.purple, fontSize: 13, fontWeight: '500' },

  // Featured cards
  featuredCard: {
    width: 150,
    height: 160,
    borderRadius: 18,
    padding: 14,
    justifyContent: 'flex-end',
  },
  heartBtn: { position: 'absolute', top: 12, right: 12 },
  heartIcon: { color: C.white, fontSize: 18 },
  featuredIconBox: {
    width: 40,
    height: 40,
    backgroundColor: 'rgba(255,255,255,0.25)',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  featuredIcon: { fontSize: 20 },
  featuredTitle: { color: C.white, fontWeight: '700', fontSize: 16 },
  featuredSub: { color: 'rgba(255,255,255,0.8)', fontSize: 12, marginTop: 2 },

  // Ongoing cards
  ongoingCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: C.white,
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  ongoingIconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  ongoingIcon: { fontSize: 20 },
  ongoingInfo: { flex: 1 },
  ongoingTitle: { fontWeight: '600', fontSize: 14, color: C.textPrimary },
  ongoingSub: { color: C.textSub, fontSize: 12, marginTop: 2, marginBottom: 6 },
  progressTrack: {
    height: 4,
    backgroundColor: '#E8E8E8',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressBar: { height: 4, borderRadius: 2 },
  progressPct: { fontWeight: '700', fontSize: 13, marginLeft: 12 },

  // Bottom tab
  bottomTab: {
    flexDirection: 'row',
    backgroundColor: C.white,
    borderTopWidth: 1,
    borderTopColor: '#EFEFEF',
    paddingTop: 10,
    paddingBottom: 20,       // extra room for home indicator on modern phones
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
