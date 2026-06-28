import React from 'react';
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
  green: '#2ECC71',
  textPrimary: '#1A1A2E',
  textSub: '#888888',
};

const STATUS_BAR_HEIGHT = Platform.OS === 'android' ? (StatusBar.currentHeight ?? 24) : 0;

// ─── Static data ──────────────────────────────────────────────────────────────
const STAT_CARDS = [
  { id: '1', value: '12', label: 'Courses enrolled', color: C.navy, icon: '📖' },
  { id: '2', value: '5',  label: 'Completed',        color: C.orange, icon: '✓' },
  { id: '3', value: '34h',label: 'Hours learned',    color: C.blue,   icon: '⏱' },
  { id: '4', value: '8',  label: 'Certificates',     color: C.green,  icon: '🎓' },
];

const ONGOING_COURSES = [
  { id: '1', title: 'Customer Journey Maps', lessons: 8,  progress: 35, color: C.purple, icon: '🗺' },
  { id: '2', title: 'Time Management',       lessons: 8,  progress: 15, color: C.orange, icon: '⏰' },
  { id: '3', title: 'Introduction to Physics',lessons: 16,progress: 60, color: C.blue,   icon: '⚗' },
];

// ─── Sub-components ───────────────────────────────────────────────────────────
const StatCard = ({ value, label, color, icon }: { value: string; label: string; color: string; icon: string }) => (
  <View style={[styles.statCard, { backgroundColor: color }]}>
    <Text style={styles.statIcon}>{icon}</Text>
    <Text style={styles.statValue}>{value}</Text>
    <Text style={styles.statLabel}>{label}</Text>
  </View>
);

const OngoingRow = ({ item }: { item: typeof ONGOING_COURSES[0] }) => (
  <View style={styles.ongoingCard}>
    <View style={[styles.ongoingIconBox, { backgroundColor: item.color + '20' }]}>
      <Text style={styles.ongoingIcon}>{item.icon}</Text>
    </View>
    <View style={styles.ongoingInfo}>
      <View style={styles.ongoingTopRow}>
        <Text style={styles.ongoingTitle}>{item.title}</Text>
        <Text style={[styles.progressPct, { color: item.color }]}>{item.progress}%</Text>
      </View>
      <Text style={styles.ongoingSub}>{item.lessons} lessons • {item.progress}% done</Text>
      <View style={styles.progressTrack}>
        <View style={[styles.progressBar, { width: `${item.progress}%` as any, backgroundColor: item.color }]} />
      </View>
    </View>
  </View>
);

// ─── Bottom Tab ───────────────────────────────────────────────────────────────
const BottomTab = ({ active = 'Profile' }: { active?: string }) => {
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
            <Text style={[styles.tabIcon, t.label === active && styles.tabIconActive]}>{t.icon}</Text>
          </View>
          <Text style={[styles.tabLabel, t.label === active && styles.tabLabelActive]}>{t.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

// ─── Screen ───────────────────────────────────────────────────────────────────
export default function ProgressScreen() {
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
            <Text style={styles.pageTitle}>My Progress</Text>
            <Text style={styles.pageSub}>Keep going, you're doing great!</Text>
          </View>

          <View style={styles.statsGrid}>
            {STAT_CARDS.map((card) => (
              <StatCard key={card.id} value={card.value} label={card.label} color={card.color} icon={card.icon} />
            ))}
          </View>

          <Text style={styles.sectionTitle}>Ongoing courses</Text>
          <View style={styles.ongoingList}>
            {ONGOING_COURSES.map((item) => (
              <OngoingRow key={item.id} item={item} />
            ))}
          </View>

          <View style={{ height: 16 }} />
        </ScrollView>

        <BottomTab active="Profile" />
      </SafeAreaView>
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.white, paddingTop: STATUS_BAR_HEIGHT },
  safe: { flex: 1, backgroundColor: C.white },
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: 16 },

  pageHeader: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 20 },
  pageTitle:  { fontWeight: '800', fontSize: 26, color: C.textPrimary },
  pageSub:    { color: C.textSub, fontSize: 14, marginTop: 4 },

  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    gap: 14,
    marginBottom: 28,
  },
  statCard: {
    width: '46%',
    borderRadius: 18,
    padding: 18,
    minHeight: 115,
    justifyContent: 'space-between',
  },
  statIcon:  { fontSize: 22, color: C.white },
  statValue: { fontWeight: '800', fontSize: 28, color: C.white, marginTop: 6 },
  statLabel: { color: 'rgba(255,255,255,0.85)', fontSize: 13, marginTop: 2 },

  sectionTitle: { fontWeight: '700', fontSize: 17, color: C.textPrimary, paddingHorizontal: 20, marginBottom: 14 },

  ongoingList: { paddingHorizontal: 20 },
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
  ongoingIconBox: { width: 44, height: 44, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  ongoingIcon:    { fontSize: 20 },
  ongoingInfo:    { flex: 1 },
  ongoingTopRow:  { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 2 },
  ongoingTitle:   { fontWeight: '600', fontSize: 14, color: C.textPrimary, flex: 1, marginRight: 8 },
  ongoingSub:     { color: C.textSub, fontSize: 12, marginBottom: 6 },
  progressTrack:  { height: 4, backgroundColor: '#E8E8E8', borderRadius: 2, overflow: 'hidden' },
  progressBar:    { height: 4, borderRadius: 2 },
  progressPct:    { fontWeight: '700', fontSize: 13 },

  bottomTab: {
    flexDirection: 'row',
    backgroundColor: C.white,
    borderTopWidth: 1,
    borderTopColor: '#EFEFEF',
    paddingTop: 10,
    paddingBottom: 20,
    paddingHorizontal: 10,
  },
  tabItem:      { flex: 1, alignItems: 'center', justifyContent: 'center' },
  tabActiveBox: { backgroundColor: C.navy, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 6, marginBottom: 2 },
  tabIcon:      { fontSize: 20, color: C.textSub },
  tabIconActive:{ color: C.white },
  tabLabel:     { fontSize: 10, color: C.textSub, marginTop: 2 },
  tabLabelActive:{ color: C.navy, fontWeight: '600' },
});
