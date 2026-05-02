import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { COLORS, SIZES, SPACING } from '../constants/theme';
import { RootStackParamList } from '../../App';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const GuestLoginScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const [roomCode, setRoomCode] = useState('');
  const [isScanning, setIsScanning] = useState(false);

  const handleScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      Alert.alert('QR Tarandı', 'Oda 101 - Ahmet Yılmaz', [
        {
          text: 'Giriş Yap',
          onPress: () => navigation.navigate('GuestDashboard', { roomCode: 'ROOM-101' }),
        },
        {
          text: 'İptal',
          style: 'cancel',
        },
      ]);
    }, 2000);
  };

  const handleManualLogin = () => {
    if (!roomCode.trim()) {
      Alert.alert('Hata', 'Lütfen oda kodunu girin');
      return;
    }
    navigation.navigate('GuestDashboard', { roomCode: roomCode.trim() });
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />
      
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name="chevron-left" size={28} color={COLORS.text} />
        </TouchableOpacity>
        <View>
          <Text style={styles.headerTitle}>Misafir Girişi</Text>
          <Text style={styles.headerSubtitle}>Oda QR kodunuzu okutun</Text>
        </View>
        <View style={{ width: 40 }} />
      </View>

      <View style={styles.content}>
        <View style={styles.scannerBox}>
          {isScanning ? (
            <View style={styles.scanningIndicator}>
              <Icon name="qrcode-scan" size={64} color={COLORS.primary} />
              <Text style={styles.scanningText}>Taranıyor...</Text>
            </View>
          ) : (
            <View style={styles.scanPlaceholder}>
              <Icon name="qrcode" size={64} color={COLORS.textMuted} />
            </View>
          )}
        </View>

        <TouchableOpacity
          style={[styles.scanButton, isScanning && styles.scanButtonDisabled]}
          activeOpacity={0.9}
          onPress={handleScan}
          disabled={isScanning}
        >
          <Text style={styles.scanButtonText}>
            {isScanning ? 'Taranıyor...' : 'QR Tara'}
          </Text>
        </TouchableOpacity>

        <View style={styles.manualInputContainer}>
          <TextInput
            style={styles.input}
            placeholder="QR kodu manuel girin"
            placeholderTextColor={COLORS.textMuted}
            value={roomCode}
            onChangeText={setRoomCode}
            autoCapitalize="characters"
          />
          <TouchableOpacity style={styles.loginButton} onPress={handleManualLogin}>
            <Text style={styles.loginButtonText}>Giriş</Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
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
  headerTitle: {
    fontSize: SIZES.xl,
    fontWeight: '600',
    color: COLORS.text,
  },
  headerSubtitle: {
    fontSize: SIZES.sm,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  content: {
    flex: 1,
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING['3xl'],
    alignItems: 'center',
  },
  scannerBox: {
    width: 220,
    height: 220,
    borderRadius: 20,
    backgroundColor: COLORS.surface,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.border,
    borderStyle: 'dashed',
    marginBottom: SPACING['3xl'],
  },
  scanPlaceholder: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  scanningIndicator: {
    justifyContent: 'center',
    alignItems: 'center',
    gap: SPACING.md,
  },
  scanningText: {
    fontSize: SIZES.md,
    color: COLORS.primary,
    fontWeight: '500',
  },
  scanButton: {
    width: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: 16,
    padding: SPACING.lg,
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  scanButtonDisabled: {
    opacity: 0.7,
  },
  scanButtonText: {
    fontSize: SIZES.lg,
    fontWeight: '600',
    color: COLORS.background,
  },
  manualInputContainer: {
    flexDirection: 'row',
    width: '100%',
    gap: SPACING.sm,
  },
  input: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    color: COLORS.text,
    fontSize: SIZES.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  loginButton: {
    backgroundColor: COLORS.surfaceLight,
    borderRadius: 12,
    paddingHorizontal: SPACING.lg,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  loginButtonText: {
    fontSize: SIZES.md,
    fontWeight: '600',
    color: COLORS.primary,
  },
});

export default GuestLoginScreen;
