import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, StatusBar, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { COLORS, SIZES, SPACING } from '../constants/theme';
import { RootStackParamList } from '../../App';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const EventsScreen = () => {
  const navigation = useNavigation<NavigationProp>();

  const events = [
    { title: 'Canlı Müzik', time: '20:00 - Rooftop Bar', icon: 'music', date: 'Bu Akşam' },
    { title: 'Yoga Seansı', time: '07:00 - Spa Merkezi', icon: 'meditation', date: 'Yarın Sabah' },
    { title: 'Aqua Aerobik', time: '10:00 - Havuz', icon: 'swim', date: 'Yarın' },
    { title: 'Şarap Tadımı', time: '18:00 - Restoran', icon: 'glass-wine', date: 'Cumartesi' },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name="chevron-left" size={28} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Etkinlikler</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {events.map((event, index) => (
          <View key={index} style={styles.eventCard}>
            <View style={styles.iconCircle}>
              <Icon name={event.icon} size={22} color={COLORS.primary} />
            </View>
            <View style={styles.eventInfo}>
              <Text style={styles.eventTitle}>{event.title}</Text>
              <Text style={styles.eventTime}>{event.time}</Text>
            </View>
            <View style={styles.dateBadge}>
              <Text style={styles.dateText}>{event.date}</Text>
            </View>
          </View>
        ))}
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
  scrollContent: { padding: SPACING.lg, gap: SPACING.md },
  eventCard: { backgroundColor: COLORS.surface, borderRadius: 16, padding: SPACING.lg, borderWidth: 1, borderColor: COLORS.border, flexDirection: 'row', alignItems: 'center', gap: SPACING.md },
  iconCircle: { width: 44, height: 44, borderRadius: 12, backgroundColor: 'rgba(212,168,67,0.15)', justifyContent: 'center', alignItems: 'center' },
  eventInfo: { flex: 1 },
  eventTitle: { fontSize: SIZES.md, fontWeight: '600', color: COLORS.text, marginBottom: 4 },
  eventTime: { fontSize: SIZES.sm, color: COLORS.textSecondary },
  dateBadge: { backgroundColor: COLORS.surfaceLight, borderRadius: 8, paddingHorizontal: SPACING.sm, paddingVertical: 4 },
  dateText: { fontSize: SIZES.xs, color: COLORS.primary, fontWeight: '500' },
});

export default EventsScreen;
