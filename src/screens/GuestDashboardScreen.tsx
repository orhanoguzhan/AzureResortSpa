import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  ScrollView,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { COLORS, SIZES, SPACING } from '../constants/theme';
import { RootStackParamList } from '../../App';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type GuestDashboardRouteProp = RouteProp<RootStackParamList, 'GuestDashboard'>;

const GuestDashboardScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<GuestDashboardRouteProp>();
  const { roomCode } = route.params;

  const menuItems = [
    { icon: 'room-service', title: 'Oda Hizmetleri', subtitle: 'Temizlik, yemek, talepler', screen: 'RoomServices' as const },
    { icon: 'silverware-fork-knife', title: 'Restoran Rezervasyon', subtitle: 'Masa ve menü rezervasyonu', screen: 'Restaurant' as const },
    { icon: 'calendar-star', title: 'Etkinlikler', subtitle: 'Otel etkinlikleri ve programlar', screen: 'Events' as const },
    { icon: 'spa', title: 'Spa & Masaj', subtitle: 'Spa rezervasyonu ve paketler', screen: 'Spa' as const },
    { icon: 'message-alert', title: 'Dilekçe & Şikayet', subtitle: 'Geri bildirim ve şikayetler', screen: 'Complaints' as const },
    { icon: 'phone', title: 'Müşteri Hizmetleri', subtitle: 'Yardım ve destek hattı', screen: 'CustomerService' as const },
    { icon: 'alert-circle', title: 'Acil Çağrı', subtitle: 'Acil durum bildirimi', screen: 'Emergency' as const, isEmergency: true },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />
      
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name="chevron-left" size={28} color={COLORS.text} />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Oda {roomCode}</Text>
          <Text style={styles.headerSubtitle}>Hoş geldiniz</Text>
        </View>
        <TouchableOpacity style={styles.logoutButton} onPress={() => navigation.navigate('Welcome')}>
          <Icon name="logout" size={20} color={COLORS.textSecondary} />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.welcomeCard}>
          <Icon name="account" size={40} color={COLORS.primary} />
          <View style={styles.welcomeTextContainer}>
            <Text style={styles.welcomeTitle}>Azure Resort & Spa</Text>
            <Text style={styles.welcomeSubtitle}>Konaklamanızın keyfini çıkarın</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Hizmetler</Text>

        <View style={styles.menuGrid}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.menuCard,
                item.isEmergency && styles.emergencyCard,
              ]}
              activeOpacity={0.8}
              onPress={() => navigation.navigate(item.screen)}
            >
              <View style={[styles.iconCircle, item.isEmergency && styles.emergencyIconCircle]}>
                <Icon
                  name={item.icon}
                  size={24}
                  color={item.isEmergency ? COLORS.accentRed : COLORS.primary}
                />
              </View>
              <Text style={[styles.menuTitle, item.isEmergency && styles.emergencyText]}>
                {item.title}
              </Text>
              <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
            </TouchableOpacity>
          ))}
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
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: COLORS.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoutButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: COLORS.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerCenter: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: SIZES.lg,
    fontWeight: '600',
    color: COLORS.text,
  },
  headerSubtitle: {
    fontSize: SIZES.sm,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  scrollContent: {
    padding: SPACING.lg,
  },
  welcomeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: SPACING.lg,
    marginBottom: SPACING.xl,
    gap: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  welcomeTextContainer: {
    flex: 1,
  },
  welcomeTitle: {
    fontSize: SIZES.xl,
    fontWeight: '600',
    color: COLORS.primary,
  },
  welcomeSubtitle: {
    fontSize: SIZES.md,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: SIZES.lg,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  menuGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
  },
  menuCard: {
    width: '47%',
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  emergencyCard: {
    borderColor: COLORS.accentRed,
    backgroundColor: 'rgba(232,93,93,0.08)',
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: 'rgba(212,168,67,0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  emergencyIconCircle: {
    backgroundColor: 'rgba(232,93,93,0.15)',
  },
  menuTitle: {
    fontSize: SIZES.md,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 4,
  },
  emergencyText: {
    color: COLORS.accentRed,
  },
  menuSubtitle: {
    fontSize: SIZES.sm,
    color: COLORS.textSecondary,
  },
});

export default GuestDashboardScreen;
