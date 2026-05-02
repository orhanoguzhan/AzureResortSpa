import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { COLORS, SIZES, SPACING } from '../constants/theme';
import { RootStackParamList } from '../../App';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

type TabType = 'overview' | 'roomServices' | 'restaurant' | 'events';

const StaffDashboardScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const [activeTab, setActiveTab] = useState<TabType>('overview');

  const quickAccessItems = [
    { label: 'Otel Durumu', screen: 'HotelStatus' as const, icon: 'bed' },
    { label: 'Spa & Masaj', screen: 'Spa' as const, icon: 'spa' },
    { label: 'Dilekçe & Şikayet', screen: 'Complaints' as const, icon: 'message-alert' },
    { label: 'Müşteri Hizmetleri', screen: 'CustomerService' as const, icon: 'headset' },
    { label: 'Acil Çağrılar', screen: 'Emergency' as const, icon: 'alert-circle', isEmergency: true },
  ];

  const tabs = [
    { key: 'overview' as TabType, label: 'Genel Bakış' },
    { key: 'roomServices' as TabType, label: 'Oda Hizmetleri' },
    { key: 'restaurant' as TabType, label: 'Restoran Rezervasyon' },
    { key: 'events' as TabType, label: 'Etkinlikler' },
  ];

  const stats = [
    { label: 'Bekleyen Oda Hizmetleri', value: 0, icon: 'room-service', color: COLORS.primary },
    { label: 'Bekleyen Şikayet', value: 0, icon: 'message-alert', color: COLORS.primary },
    { label: 'Acil Çağrı', value: 0, icon: 'alert', color: COLORS.accentRed },
    { label: 'Spa Rezervasyon', value: 0, icon: 'spa', color: COLORS.primary },
    { label: 'Müşteri Talebi', value: 0, icon: 'headset', color: COLORS.primary },
  ];

  const renderOverview = () => (
    <View style={styles.statsGrid}>
      {stats.map((stat, index) => (
        <View key={index} style={[styles.statCard, stat.color === COLORS.accentRed && styles.statCardRed]}>
          <View style={styles.statHeader}>
            <Icon name={stat.icon} size={18} color={stat.color} />
            <Text style={styles.statLabel}>{stat.label}</Text>
          </View>
          <Text style={[styles.statValue, { color: stat.color }]}>{stat.value}</Text>
        </View>
      ))}
    </View>
  );

  const renderEmptyTab = (message: string) => (
    <View style={styles.emptyTab}>
      <Icon name="inbox" size={48} color={COLORS.textMuted} />
      <Text style={styles.emptyTabText}>{message}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />
      
      <View style={styles.header}>
        <View>
          <Text style={styles.staffName}>Ali Yılmaz</Text>
          <Text style={styles.staffRole}>Resepsiyon</Text>
        </View>
        <TouchableOpacity style={styles.logoutButton} onPress={() => navigation.navigate('Welcome')}>
          <Icon name="logout" size={20} color={COLORS.textSecondary} />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Quick Access */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.quickAccessScroll}
        >
          {quickAccessItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.quickButton, item.isEmergency && styles.quickButtonEmergency]}
              onPress={() => navigation.navigate(item.screen)}
            >
              <Icon
                name={item.icon}
                size={18}
                color={item.isEmergency ? COLORS.accentRed : COLORS.textSecondary}
              />
              <Text style={[styles.quickButtonText, item.isEmergency && styles.quickButtonTextEmergency]}>
                {item.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Tabs */}
        <View style={styles.tabContainer}>
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab.key}
              style={[styles.tab, activeTab === tab.key && styles.tabActive]}
              onPress={() => setActiveTab(tab.key)}
            >
              <Text style={[styles.tabText, activeTab === tab.key && styles.tabTextActive]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Tab Content */}
        <View style={styles.tabContent}>
          {activeTab === 'overview' && renderOverview()}
          {activeTab === 'roomServices' && renderEmptyTab('Bekleyen oda hizmeti bulunmuyor')}
          {activeTab === 'restaurant' && renderEmptyTab('Restoran rezervasyonu bulunmuyor')}
          {activeTab === 'events' && renderEmptyTab('Yaklaşan etkinlik bulunmuyor')}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.xl + 20,
    paddingBottom: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  staffName: {
    fontSize: SIZES.lg,
    fontWeight: '600',
    color: COLORS.text,
  },
  staffRole: {
    fontSize: SIZES.sm,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  logoutButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: COLORS.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContent: {
    paddingVertical: SPACING.lg,
  },
  quickAccessScroll: {
    paddingHorizontal: SPACING.lg,
    gap: SPACING.sm,
    flexDirection: 'row',
    marginBottom: SPACING.lg,
  },
  quickButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: SPACING.xs,
  },
  quickButtonEmergency: {
    borderColor: COLORS.accentRed,
    backgroundColor: 'rgba(232,93,93,0.08)',
  },
  quickButtonText: {
    fontSize: SIZES.sm,
    color: COLORS.textSecondary,
  },
  quickButtonTextEmergency: {
    color: COLORS.accentRed,
  },
  tabContainer: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.lg,
    gap: SPACING.sm,
    marginBottom: SPACING.lg,
  },
  tab: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: 20,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  tabActive: {
    backgroundColor: COLORS.text,
    borderColor: COLORS.text,
  },
  tabText: {
    fontSize: SIZES.sm,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  tabTextActive: {
    color: COLORS.background,
  },
  tabContent: {
    paddingHorizontal: SPACING.lg,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
  },
  statCard: {
    width: '47%',
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  statCardRed: {
    borderColor: 'rgba(232,93,93,0.3)',
  },
  statHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  statLabel: {
    fontSize: SIZES.sm,
    color: COLORS.textSecondary,
    flex: 1,
    flexWrap: 'wrap',
  },
  statValue: {
    fontSize: SIZES['3xl'],
    fontWeight: '700',
  },
  emptyTab: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING['4xl'],
    gap: SPACING.md,
  },
  emptyTabText: {
    fontSize: SIZES.md,
    color: COLORS.textMuted,
  },
});

export default StaffDashboardScreen;
