import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  ScrollView,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { COLORS, SIZES, SPACING } from '../constants/theme';
import { RootStackParamList } from '../../App';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const SpaScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null);

  const packages = [
    { id: 'classic', name: 'Klasik Masaj', duration: '60 dk', price: '850 TL', icon: 'hand-water' },
    { id: 'aroma', name: 'Aromaterapi', duration: '90 dk', price: '1.200 TL', icon: 'flower' },
    { id: 'hotstone', name: 'Sıcak Taş', duration: '75 dk', price: '1.000 TL', icon: 'fire' },
    { id: 'turkish', name: 'Hamam Paketi', duration: '120 dk', price: '1.500 TL', icon: 'water' },
  ];

  const handleReserve = () => {
    if (!selectedPackage) {
      Alert.alert('Hata', 'Lütfen bir paket seçin');
      return;
    }
    const pkg = packages.find((p) => p.id === selectedPackage);
    Alert.alert('Rezervasyon Alındı', `${pkg?.name} paketi için rezervasyonunuz oluşturuldu.`);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name="chevron-left" size={28} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Spa & Masaj</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {packages.map((pkg) => (
          <TouchableOpacity
            key={pkg.id}
            style={[styles.packageCard, selectedPackage === pkg.id && styles.packageCardActive]}
            activeOpacity={0.8}
            onPress={() => setSelectedPackage(pkg.id)}
          >
            <View style={styles.iconCircle}>
              <Icon name={pkg.icon} size={22} color={COLORS.primary} />
            </View>
            <View style={styles.packageInfo}>
              <Text style={styles.packageName}>{pkg.name}</Text>
              <Text style={styles.packageDuration}>{pkg.duration}</Text>
            </View>
            <Text style={styles.packagePrice}>{pkg.price}</Text>
          </TouchableOpacity>
        ))}

        <TouchableOpacity style={styles.reserveButton} activeOpacity={0.9} onPress={handleReserve}>
          <Text style={styles.reserveButtonText}>Rezervasyon Yap</Text>
        </TouchableOpacity>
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
  packageCard: { backgroundColor: COLORS.surface, borderRadius: 16, padding: SPACING.lg, borderWidth: 1, borderColor: COLORS.border, flexDirection: 'row', alignItems: 'center', gap: SPACING.md },
  packageCardActive: { borderColor: COLORS.primary, backgroundColor: 'rgba(212,168,67,0.08)' },
  iconCircle: { width: 44, height: 44, borderRadius: 12, backgroundColor: 'rgba(212,168,67,0.15)', justifyContent: 'center', alignItems: 'center' },
  packageInfo: { flex: 1 },
  packageName: { fontSize: SIZES.md, fontWeight: '600', color: COLORS.text, marginBottom: 4 },
  packageDuration: { fontSize: SIZES.sm, color: COLORS.textSecondary },
  packagePrice: { fontSize: SIZES.lg, fontWeight: '700', color: COLORS.primary },
  reserveButton: { backgroundColor: COLORS.primary, borderRadius: 16, padding: SPACING.lg, alignItems: 'center', marginTop: SPACING.md },
  reserveButtonText: { fontSize: SIZES.lg, fontWeight: '600', color: COLORS.background },
});

export default SpaScreen;
