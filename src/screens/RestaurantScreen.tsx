import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  ScrollView,
  TextInput,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { COLORS, SIZES, SPACING } from '../constants/theme';
import { RootStackParamList } from '../../App';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const RestaurantScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const [guests, setGuests] = useState('2');
  const [time, setTime] = useState('');

  const restaurants = [
    { name: 'Azure Ana Restoran', type: 'Açık Büfe', icon: 'buffet' },
    { name: 'Rooftop Bar', type: 'Bar & Snack', icon: 'glass-cocktail' },
    { name: 'Pool Cafe', type: 'Hafif Atıştırmalık', icon: 'pool' },
  ];

  const handleReserve = (restaurantName: string) => {
    if (!time.trim()) {
      Alert.alert('Hata', 'Lütfen saat girin');
      return;
    }
    Alert.alert('Rezervasyon Alındı', `${restaurantName} için ${time} - ${guests} kişi`);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name="chevron-left" size={28} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Restoran Rezervasyon</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.inputRow}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Kişi Sayısı</Text>
            <TextInput
              style={styles.input}
              value={guests}
              onChangeText={setGuests}
              keyboardType="number-pad"
              placeholderTextColor={COLORS.textMuted}
            />
          </View>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Saat</Text>
            <TextInput
              style={styles.input}
              value={time}
              onChangeText={setTime}
              placeholder="19:30"
              placeholderTextColor={COLORS.textMuted}
            />
          </View>
        </View>

        <Text style={styles.sectionTitle}>Restoranlar</Text>
        {restaurants.map((r, i) => (
          <View key={i} style={styles.restaurantCard}>
            <View style={styles.restaurantInfo}>
              <View style={styles.iconCircle}>
                <Icon name={r.icon} size={22} color={COLORS.primary} />
              </View>
              <View>
                <Text style={styles.restaurantName}>{r.name}</Text>
                <Text style={styles.restaurantType}>{r.type}</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.reserveButton} onPress={() => handleReserve(r.name)}>
              <Text style={styles.reserveButtonText}>Rezerve</Text>
            </TouchableOpacity>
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
  scrollContent: { padding: SPACING.lg },
  inputRow: { flexDirection: 'row', gap: SPACING.md, marginBottom: SPACING.xl },
  inputGroup: { flex: 1 },
  label: { fontSize: SIZES.sm, color: COLORS.textSecondary, marginBottom: SPACING.xs },
  input: { backgroundColor: COLORS.surface, borderRadius: 12, paddingHorizontal: SPACING.lg, paddingVertical: SPACING.md, color: COLORS.text, fontSize: SIZES.md, borderWidth: 1, borderColor: COLORS.border },
  sectionTitle: { fontSize: SIZES.lg, fontWeight: '600', color: COLORS.text, marginBottom: SPACING.md },
  restaurantCard: { backgroundColor: COLORS.surface, borderRadius: 16, padding: SPACING.lg, marginBottom: SPACING.md, borderWidth: 1, borderColor: COLORS.border, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  restaurantInfo: { flexDirection: 'row', alignItems: 'center', gap: SPACING.md },
  iconCircle: { width: 44, height: 44, borderRadius: 12, backgroundColor: 'rgba(212,168,67,0.15)', justifyContent: 'center', alignItems: 'center' },
  restaurantName: { fontSize: SIZES.md, fontWeight: '600', color: COLORS.text },
  restaurantType: { fontSize: SIZES.sm, color: COLORS.textSecondary, marginTop: 2 },
  reserveButton: { backgroundColor: COLORS.primary, borderRadius: 12, paddingHorizontal: SPACING.lg, paddingVertical: SPACING.md },
  reserveButtonText: { fontSize: SIZES.md, fontWeight: '600', color: COLORS.background },
});

export default RestaurantScreen;
