import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { COLORS, SIZES, SPACING } from '../constants/theme';
import { RootStackParamList } from '../../App';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const WelcomeScreen = () => {
  const navigation = useNavigation<NavigationProp>();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.logoContainer}>
          <View style={styles.logoBox}>
            <Icon name="office-building" size={48} color={COLORS.primary} />
          </View>
          <Text style={styles.title}>Azure</Text>
          <Text style={styles.subtitle}>RESORT & SPA</Text>
        </View>

        <View style={styles.buttonsContainer}>
          <TouchableOpacity
            style={styles.guestButton}
            activeOpacity={0.9}
            onPress={() => navigation.navigate('GuestLogin')}
          >
            <View style={styles.iconContainer}>
              <Icon name="qrcode-scan" size={24} color={COLORS.primary} />
            </View>
            <View style={styles.buttonTextContainer}>
              <Text style={styles.buttonTitle}>Misafir Girişi</Text>
              <Text style={styles.buttonSubtitle}>Oda QR kodunuzu okutun</Text>
            </View>
            <Icon name="chevron-right" size={24} color={COLORS.primaryDark} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.staffButton}
            activeOpacity={0.9}
            onPress={() => navigation.navigate('StaffLogin')}
          >
            <View style={[styles.iconContainer, { backgroundColor: COLORS.surfaceLight }]}>
              <Icon name="account" size={24} color={COLORS.primary} />
            </View>
            <View style={styles.buttonTextContainer}>
              <Text style={[styles.buttonTitle, { color: COLORS.text }]}>Personel Girişi</Text>
              <Text style={styles.buttonSubtitle}>Departman paneli</Text>
            </View>
            <Icon name="chevron-right" size={24} color={COLORS.textSecondary} />
          </TouchableOpacity>
        </View>

        <Text style={styles.version}>Azure PMS · v2.0</Text>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING['4xl'],
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: SPACING['4xl'],
  },
  logoBox: {
    width: 72,
    height: 72,
    borderRadius: 20,
    backgroundColor: COLORS.surface,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  title: {
    fontSize: SIZES['4xl'],
    fontWeight: '700',
    color: COLORS.primary,
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: SIZES.sm,
    color: COLORS.textSecondary,
    letterSpacing: 3,
    marginTop: SPACING.xs,
  },
  buttonsContainer: {
    width: '100%',
    maxWidth: 360,
    gap: SPACING.md,
  },
  guestButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    borderRadius: 16,
    padding: SPACING.lg,
    gap: SPACING.md,
  },
  staffButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: SPACING.lg,
    gap: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: 'rgba(0,0,0,0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonTextContainer: {
    flex: 1,
  },
  buttonTitle: {
    fontSize: SIZES.lg,
    fontWeight: '600',
    color: COLORS.background,
  },
  buttonSubtitle: {
    fontSize: SIZES.sm,
    color: 'rgba(11,14,20,0.7)',
    marginTop: 2,
  },
  version: {
    marginTop: SPACING['3xl'],
    fontSize: SIZES.sm,
    color: COLORS.textMuted,
  },
});

export default WelcomeScreen;
