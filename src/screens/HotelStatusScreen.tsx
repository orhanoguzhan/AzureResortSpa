import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, StatusBar, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { COLORS, SIZES, SPACING } from '../constants/theme';
import { RootStackParamList } from '../../App';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const HotelStatusScreen = () => {
  const navigation = useNavigation<NavigationProp>();

  const stats = [
    { label: 'Toplam Oda', value: 120, icon: 'bed', color: COLORS.primary },
    { label: 'Dolu Oda', value: 98, icon: 'bed-occupied', color: COLORS.accentGreen },
    { label: 'Boş Oda', value: 22, icon: 'bed-empty', color: COLORS.accentBlue },
    { label: 'Bakımda', value: 5, icon: 'wrench', color: COLORS.textMuted },
    { label: 'Bugün Giriş', value: 12, icon: 'login', color: COLORS.primary },
    { label: 'Bugün Çıkış', value: 8, icon: 'logout', color: COLORS.accentRed },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name="chevron-left" size={28} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Otel Durumu</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.statsGrid}>
          {stats.map((stat, index) => (
            <View key={index} style={styles.statCard}>
              <View style={[styles.iconCircle, { backgroundColor: `${stat.color}20` }]}>
                <Icon name={stat.icon} size={22} color={stat.color} />
              </View>
              <Text style={styles.statLabel}>{stat.label}</Text>
              <Text style={[styles.statValue, { color: stat.color }]}>{stat.value}</Text>
            </View>
          ))}
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>Doluluk Oranı</Text>
          <View style={styles.progressBarContainer}>
            <View style={[styles.progressBar, { width: '82%' }]} />
          </View>
          <Text style={styles.progressText}>%82</Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg, paddingTop: SPACING.xl + 20, paddingBottom: SPACING.lg,
    borderBottomWidth: 1, borderBottomColor: COLORS.border,
  },
  backButton: { width: 40, height: 40, borderRadius: 12, backgroundColor: COLORS.surface, justifyContent: 'center', alignItems: 'center' },
  headerTitle: { fontSize: SIZES.xl, fontWeight: '600', color: COLORS.text },
  scrollContent: { padding: SPACING.lg },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.md, marginBottom: SPACING.xl },
  statCard: { width: '47%', backgroundColor: COLORS.surface, borderRadius: 16, padding: SPACING.lg, borderWidth: 1, borderColor: COLORS.border },
  iconCircle: { width: 44, height: 44, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginBottom: SPACING.md },
  statLabel: { fontSize: SIZES.sm, color: COLORS.textSecondary, marginBottom: SPACING.xs },
  statValue: { fontSize: SIZES['3xl'], fontWeight: '700' },
  infoCard: { backgroundColor: COLORS.surface, borderRadius: 16, padding: SPACING.lg, borderWidth: 1, borderColor: COLORS.border },
  infoTitle: { fontSize: SIZES.lg, fontWeight: '600', color: COLORS.text, marginBottom: SPACING.md },
  progressBarContainer: { height: 12, backgroundColor: COLORS.surfaceLight, borderRadius: 6, overflow: 'hidden', marginBottom: SPACING.sm },
  progressBar: { height: '100%', backgroundColor: COLORS.primary, borderRadius: 6 },
  progressText: { fontSize: SIZES.xl, fontWeight: '700', color: COLORS.primary, textAlign: 'right' },
});

export default HotelStatusScreen;
