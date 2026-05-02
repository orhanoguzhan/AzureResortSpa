import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, StatusBar, Linking, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { COLORS, SIZES, SPACING } from '../constants/theme';
import { RootStackParamList } from '../../App';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const EmergencyScreen = () => {
  const navigation = useNavigation<NavigationProp>();

  const emergencies = [
    { label: 'Acil Servis', number: '112', icon: 'hospital', color: COLORS.accentRed },
    { label: 'Resepsiyon', number: '0', icon: 'phone', color: COLORS.primary },
    { label: 'Güvenlik', number: '0', icon: 'shield', color: COLORS.accentBlue },
    { label: 'Yangın', number: '110', icon: 'fire', color: COLORS.accentRed },
  ];

  const handleCall = (number: string, label: string) => {
    if (number === '0') {
      Alert.alert('Bilgi', `${label} dahili numarası aranıyor...`);
      return;
    }
    const url = `tel:${number}`;
    Linking.canOpenURL(url).then((supported) => {
      if (supported) {
        Linking.openURL(url);
      } else {
        Alert.alert('Hata', 'Arama yapılamıyor');
      }
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name="chevron-left" size={28} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Acil Çağrı</Text>
        <View style={{ width: 40 }} />
      </View>

      <View style={styles.content}>
        <View style={styles.warningCard}>
          <Icon name="alert-circle" size={40} color={COLORS.accentRed} />
          <Text style={styles.warningTitle}>Acil Durum</Text>
          <Text style={styles.warningText}>
            Acil bir durumda doğrudan arama yapabilir veya resepsiyondan yardım isteyebilirsiniz.
          </Text>
        </View>

        <View style={styles.buttonsContainer}>
          {emergencies.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.emergencyButton, { borderColor: item.color }]}
              activeOpacity={0.8}
              onPress={() => handleCall(item.number, item.label)}
            >
              <View style={[styles.iconCircle, { backgroundColor: `${item.color}20` }]}>
                <Icon name={item.icon} size={24} color={item.color} />
              </View>
              <View style={styles.buttonInfo}>
                <Text style={styles.buttonLabel}>{item.label}</Text>
                <Text style={[styles.buttonNumber, { color: item.color }]}>{item.number}</Text>
              </View>
              <Icon name="phone" size={20} color={item.color} />
            </TouchableOpacity>
          ))}
        </View>
      </View>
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
  content: { padding: SPACING.lg },
  warningCard: { backgroundColor: 'rgba(232,93,93,0.08)', borderRadius: 16, padding: SPACING.xl, alignItems: 'center', borderWidth: 1, borderColor: 'rgba(232,93,93,0.3)', marginBottom: SPACING.xl },
  warningTitle: { fontSize: SIZES.xl, fontWeight: '600', color: COLORS.accentRed, marginTop: SPACING.md, marginBottom: SPACING.sm },
  warningText: { fontSize: SIZES.md, color: COLORS.textSecondary, textAlign: 'center' },
  buttonsContainer: { gap: SPACING.md },
  emergencyButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.surface, borderRadius: 16, padding: SPACING.lg, borderWidth: 1, gap: SPACING.md },
  iconCircle: { width: 48, height: 48, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
  buttonInfo: { flex: 1 },
  buttonLabel: { fontSize: SIZES.md, fontWeight: '600', color: COLORS.text, marginBottom: 2 },
  buttonNumber: { fontSize: SIZES.lg, fontWeight: '700' },
});

export default EmergencyScreen;
