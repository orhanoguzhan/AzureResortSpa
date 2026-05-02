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

const RoomServicesScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const [request, setRequest] = useState('');

  const services = [
    { icon: 'broom', title: 'Oda Temizliği', desc: 'Günlük oda temizliği hizmeti' },
    { icon: 'silverware-fork-knife', title: 'Oda Servisi', desc: 'Yemek ve içecek servisi' },
    { icon: 'tshirt-v', title: 'Çamaşır & Ütü', desc: 'Çamaşır yıkama ve ütüleme' },
    { icon: 'towel', title: 'Havlu Değişimi', desc: 'Temiz havlu talebi' },
  ];

  const handleRequest = () => {
    if (!request.trim()) {
      Alert.alert('Hata', 'Lütfen bir talep girin');
      return;
    }
    Alert.alert('Başarılı', 'Oda hizmet talebiniz alındı');
    setRequest('');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name="chevron-left" size={28} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Oda Hizmetleri</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.servicesGrid}>
          {services.map((service, index) => (
            <TouchableOpacity key={index} style={styles.serviceCard} activeOpacity={0.8}>
              <View style={styles.iconCircle}>
                <Icon name={service.icon} size={24} color={COLORS.primary} />
              </View>
              <Text style={styles.serviceTitle}>{service.title}</Text>
              <Text style={styles.serviceDesc}>{service.desc}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.requestSection}>
          <Text style={styles.sectionTitle}>Özel Talep</Text>
          <TextInput
            style={styles.textArea}
            placeholder="Ekstra talebinizi yazın..."
            placeholderTextColor={COLORS.textMuted}
            value={request}
            onChangeText={setRequest}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
          <TouchableOpacity style={styles.submitButton} activeOpacity={0.9} onPress={handleRequest}>
            <Text style={styles.submitButtonText}>Talep Gönder</Text>
          </TouchableOpacity>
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
  servicesGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.md, marginBottom: SPACING.xl },
  serviceCard: { width: '47%', backgroundColor: COLORS.surface, borderRadius: 16, padding: SPACING.lg, borderWidth: 1, borderColor: COLORS.border },
  iconCircle: { width: 44, height: 44, borderRadius: 12, backgroundColor: 'rgba(212,168,67,0.15)', justifyContent: 'center', alignItems: 'center', marginBottom: SPACING.md },
  serviceTitle: { fontSize: SIZES.md, fontWeight: '600', color: COLORS.text, marginBottom: 4 },
  serviceDesc: { fontSize: SIZES.sm, color: COLORS.textSecondary },
  requestSection: { gap: SPACING.md },
  sectionTitle: { fontSize: SIZES.lg, fontWeight: '600', color: COLORS.text, marginBottom: SPACING.sm },
  textArea: { backgroundColor: COLORS.surface, borderRadius: 16, padding: SPACING.lg, color: COLORS.text, fontSize: SIZES.md, borderWidth: 1, borderColor: COLORS.border, minHeight: 100 },
  submitButton: { backgroundColor: COLORS.primary, borderRadius: 16, padding: SPACING.lg, alignItems: 'center' },
  submitButtonText: { fontSize: SIZES.lg, fontWeight: '600', color: COLORS.background },
});

export default RoomServicesScreen;
