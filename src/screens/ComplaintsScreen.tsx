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

const ComplaintsScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [type, setType] = useState<'complaint' | 'request'>('complaint');

  const handleSubmit = () => {
    if (!subject.trim() || !message.trim()) {
      Alert.alert('Hata', 'Lütfen konu ve mesaj alanlarını doldurun');
      return;
    }
    Alert.alert('Gönderildi', type === 'complaint' ? 'Şikayetiniz alındı' : 'Talebiniz alındı');
    setSubject('');
    setMessage('');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name="chevron-left" size={28} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Dilekçe & Şikayet</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.typeSelector}>
          <TouchableOpacity
            style={[styles.typeButton, type === 'complaint' && styles.typeButtonActive]}
            onPress={() => setType('complaint')}
          >
            <Text style={[styles.typeText, type === 'complaint' && styles.typeTextActive]}>Şikayet</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.typeButton, type === 'request' && styles.typeButtonActive]}
            onPress={() => setType('request')}
          >
            <Text style={[styles.typeText, type === 'request' && styles.typeTextActive]}>Talep</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.label}>Konu</Text>
        <TextInput
          style={styles.input}
          value={subject}
          onChangeText={setSubject}
          placeholder="Konu başlığı..."
          placeholderTextColor={COLORS.textMuted}
        />

        <Text style={styles.label}>Mesaj</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          value={message}
          onChangeText={setMessage}
          placeholder="Detaylı açıklama..."
          placeholderTextColor={COLORS.textMuted}
          multiline
          numberOfLines={6}
          textAlignVertical="top"
        />

        <TouchableOpacity style={styles.submitButton} activeOpacity={0.9} onPress={handleSubmit}>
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
  headerTitle: { fontSize: SIZES.xl, fontWeight: '600', color: COLORS.text },
  scrollContent: { padding: SPACING.lg, gap: SPACING.md },
  typeSelector: { flexDirection: 'row', gap: SPACING.md, marginBottom: SPACING.md },
  typeButton: { flex: 1, backgroundColor: COLORS.surface, borderRadius: 12, padding: SPACING.md, alignItems: 'center', borderWidth: 1, borderColor: COLORS.border },
  typeButtonActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  typeText: { fontSize: SIZES.md, fontWeight: '500', color: COLORS.textSecondary },
  typeTextActive: { color: COLORS.background },
  label: { fontSize: SIZES.md, fontWeight: '500', color: COLORS.text, marginBottom: SPACING.xs },
  input: { backgroundColor: COLORS.surface, borderRadius: 16, paddingHorizontal: SPACING.lg, paddingVertical: SPACING.md, color: COLORS.text, fontSize: SIZES.md, borderWidth: 1, borderColor: COLORS.border },
  textArea: { minHeight: 120, paddingTop: SPACING.md },
  submitButton: { backgroundColor: COLORS.primary, borderRadius: 16, padding: SPACING.lg, alignItems: 'center', marginTop: SPACING.md },
  submitButtonText: { fontSize: SIZES.lg, fontWeight: '600', color: COLORS.background },
});

export default ComplaintsScreen;
