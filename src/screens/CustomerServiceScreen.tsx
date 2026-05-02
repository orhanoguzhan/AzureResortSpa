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
  Linking,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { COLORS, SIZES, SPACING } from '../constants/theme';
import { RootStackParamList } from '../../App';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const CustomerServiceScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const [question, setQuestion] = useState('');

  const faqs = [
    { q: 'Oda servisi saatleri nedir?', a: 'Oda servisi 7/24 hizmet vermektedir.' },
    { q: 'Spa rezervasyonu nasıl yapılır?', a: 'Spa & Masaj menüsünden rezervasyon yapabilirsiniz.' },
    { q: 'Wifi şifresi nedir?', a: 'Kullanıcı adı: AzureGuest | Şifre: Welcome2024' },
    { q: 'Çıkış saati kaçtır?', a: 'Standart çıkış saati 12:00\'dir.' },
  ];

  const handleCall = () => {
    Linking.openURL('tel:0').catch(() => Alert.alert('Hata', 'Arama yapılamıyor'));
  };

  const handleSend = () => {
    if (!question.trim()) {
      Alert.alert('Hata', 'Lütfen bir soru yazın');
      return;
    }
    Alert.alert('Gönderildi', 'Sorunuz müşteri hizmetlerine iletildi.');
    setQuestion('');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name="chevron-left" size={28} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Müşteri Hizmetleri</Text>
        <TouchableOpacity style={styles.callButton} onPress={handleCall}>
          <Icon name="phone" size={20} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.contactCard}>
          <Icon name="headset" size={32} color={COLORS.primary} />
          <Text style={styles.contactTitle}>7/24 Destek Hattı</Text>
          <Text style={styles.contactText}>Her türlü soru ve talebiniz için bize ulaşabilirsiniz.</Text>
          <TouchableOpacity style={styles.callActionButton} onPress={handleCall}>
            <Icon name="phone" size={18} color={COLORS.background} />
            <Text style={styles.callActionText}>Hemen Ara</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>Sıkça Sorulan Sorular</Text>
        {faqs.map((faq, index) => (
          <View key={index} style={styles.faqCard}>
            <Text style={styles.faqQuestion}>{faq.q}</Text>
            <Text style={styles.faqAnswer}>{faq.a}</Text>
          </View>
        ))}

        <Text style={styles.sectionTitle}>Bize Sorun</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          value={question}
          onChangeText={setQuestion}
          placeholder="Sorunuzu yazın..."
          placeholderTextColor={COLORS.textMuted}
          multiline
          numberOfLines={4}
          textAlignVertical="top"
        />
        <TouchableOpacity style={styles.submitButton} activeOpacity={0.9} onPress={handleSend}>
          <Text style={styles.submitButtonText}>Gönder</Text>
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
  callButton: { width: 40, height: 40, borderRadius: 12, backgroundColor: COLORS.surface, justifyContent: 'center', alignItems: 'center' },
  headerTitle: { fontSize: SIZES.xl, fontWeight: '600', color: COLORS.text },
  scrollContent: { padding: SPACING.lg },
  contactCard: { backgroundColor: COLORS.surface, borderRadius: 16, padding: SPACING.xl, alignItems: 'center', borderWidth: 1, borderColor: COLORS.border, marginBottom: SPACING.xl, gap: SPACING.sm },
  contactTitle: { fontSize: SIZES.lg, fontWeight: '600', color: COLORS.primary, marginTop: SPACING.sm },
  contactText: { fontSize: SIZES.md, color: COLORS.textSecondary, textAlign: 'center' },
  callActionButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.primary, borderRadius: 12, paddingHorizontal: SPACING.xl, paddingVertical: SPACING.md, gap: SPACING.sm, marginTop: SPACING.sm },
  callActionText: { fontSize: SIZES.md, fontWeight: '600', color: COLORS.background },
  sectionTitle: { fontSize: SIZES.lg, fontWeight: '600', color: COLORS.text, marginBottom: SPACING.md, marginTop: SPACING.md },
  faqCard: { backgroundColor: COLORS.surface, borderRadius: 16, padding: SPACING.lg, marginBottom: SPACING.md, borderWidth: 1, borderColor: COLORS.border },
  faqQuestion: { fontSize: SIZES.md, fontWeight: '600', color: COLORS.text, marginBottom: SPACING.xs },
  faqAnswer: { fontSize: SIZES.sm, color: COLORS.textSecondary },
  input: { backgroundColor: COLORS.surface, borderRadius: 16, paddingHorizontal: SPACING.lg, paddingVertical: SPACING.md, color: COLORS.text, fontSize: SIZES.md, borderWidth: 1, borderColor: COLORS.border },
  textArea: { minHeight: 100, paddingTop: SPACING.md, marginBottom: SPACING.md },
  submitButton: { backgroundColor: COLORS.primary, borderRadius: 16, padding: SPACING.lg, alignItems: 'center' },
  submitButtonText: { fontSize: SIZES.lg, fontWeight: '600', color: COLORS.background },
});

export default CustomerServiceScreen;
