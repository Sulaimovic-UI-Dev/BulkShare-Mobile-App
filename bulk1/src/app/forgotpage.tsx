import { useState } from 'react';
import { useRouter } from 'expo-router';
import {
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { AppButton } from '@/components/ui/app-button';
import {
  BulkShareColors,
  Radii,
  Spacing,
  Typography,
} from '@/constants/theme';

const BRAND_GREEN = '#079A55';
const INPUT_PLACEHOLDER = '#B8CDBE';

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const [phone, setPhone] = useState('');
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleReset = () => {
    const normalizedPhone = phone.replace(/[\s()-]/g, '');

    if (!normalizedPhone) {
      setPhoneError('Enter your Nigerian phone number.');
      setStatusMessage(null);
      return;
    }

    if (!/^[789]\d{9}$/.test(normalizedPhone)) {
      setPhoneError('Enter 10 digits after +234, starting with 7, 8, or 9.');
      setStatusMessage(null);
      return;
    }

    setPhoneError(null);
    setStatusMessage(
      'Password recovery is not connected yet. No reset code was sent.',
    );
  };

  const handlePhoneChange = (value: string) => {
    setPhone(value);
    setPhoneError(null);
    setStatusMessage(null);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.topSection}>
        <Text style={styles.logo} accessibilityLabel="BulkShare">
          <Text style={styles.bulk}>Bulk</Text>
          <Text style={styles.share}>Share</Text>
        </Text>
      </View>

      <View
        style={[
          styles.greenSection,
          { borderTopRightRadius: Math.min(width * 0.46, 220) },
        ]}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.title}>Forgot Password?</Text>
          <Text style={styles.description}>
            Enter the Nigerian phone number linked to your account. Password
            recovery is not connected yet, so no reset code can be sent.
          </Text>

          <Text style={styles.fieldLabel}>Phone number</Text>
          <View
            style={[
              styles.inputRow,
              phoneError ? styles.inputRowError : null,
            ]}
          >
            <Text style={styles.flag} accessibilityLabel="Nigeria">
              🇳🇬
            </Text>
            <Text style={styles.countryCode}>+234</Text>
            <View style={styles.divider} />
            <TextInput
              accessibilityLabel="Nigerian phone number"
              accessibilityHint="Enter 10 digits without the leading zero"
              keyboardType="phone-pad"
              onChangeText={handlePhoneChange}
              placeholder="10-digit mobile number"
              placeholderTextColor={INPUT_PLACEHOLDER}
              style={styles.phoneInput}
              value={phone}
            />
          </View>

          {phoneError ? (
            <Text style={styles.errorMessage}>{phoneError}</Text>
          ) : null}

          <AppButton
            accessibilityLabel="Validate phone number for password recovery"
            label="Send Reset Code"
            onPress={handleReset}
            style={styles.sendButton}
            variant="primary"
          />

          {statusMessage ? (
            <View style={styles.notice}>
              <Ionicons
                name="information-circle-outline"
                size={20}
                color={BulkShareColors.orange}
              />
              <Text style={styles.noticeText}>{statusMessage}</Text>
            </View>
          ) : null}

          <Pressable
            accessibilityRole="button"
            onPress={() => router.push('/loginpage')}
            style={styles.backLink}
          >
            <Ionicons
              name="chevron-back"
              size={18}
              color={BulkShareColors.white}
            />
            <Text style={styles.backText}>Back to Log In</Text>
          </Pressable>
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BulkShareColors.cream,
  },
  topSection: {
    height: '25%',
    justifyContent: 'flex-end',
    paddingHorizontal: Spacing.four,
    paddingBottom: Spacing.four,
  },
  logo: {
    fontSize: 40,
    lineHeight: 48,
    fontWeight: Typography.weightBold,
  },
  bulk: {
    color: BRAND_GREEN,
  },
  share: {
    color: BulkShareColors.orange,
  },
  greenSection: {
    flex: 1,
    backgroundColor: BulkShareColors.forestLight,
    borderTopWidth: 3,
    borderTopColor: '#A8B5AA',
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.five,
  },
  content: {
    flexGrow: 1,
    paddingBottom: Spacing.four,
  },
  title: {
    color: BulkShareColors.white,
    fontSize: Typography.title,
    lineHeight: 34,
    fontWeight: Typography.weightBold,
  },
  description: {
    color: '#E1E9E2',
    fontSize: Typography.body,
    lineHeight: 23,
    marginTop: Spacing.two,
    marginBottom: Spacing.five,
  },
  fieldLabel: {
    color: BulkShareColors.cream,
    fontSize: Typography.label,
    fontWeight: Typography.weightMedium,
    marginBottom: Spacing.two,
  },
  inputRow: {
    minHeight: 58,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.three,
    borderWidth: 1,
    borderColor: '#6E9A80',
    borderRadius: Radii.medium,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
  },
  inputRowError: {
    borderColor: BulkShareColors.warning,
  },
  flag: {
    fontSize: 20,
    marginRight: Spacing.one,
  },
  countryCode: {
    color: BulkShareColors.white,
    fontSize: Typography.body,
    fontWeight: Typography.weightMedium,
  },
  divider: {
    width: 1,
    height: 24,
    backgroundColor: '#6E9A80',
    marginHorizontal: Spacing.two,
  },
  phoneInput: {
    flex: 1,
    minWidth: 0,
    color: BulkShareColors.white,
    fontSize: Typography.body,
    paddingVertical: Spacing.two,
  },
  errorMessage: {
    color: BulkShareColors.warning,
    fontSize: Typography.caption,
    lineHeight: 18,
    marginTop: Spacing.two,
  },
  sendButton: {
    width: '100%',
    minHeight: 56,
    marginTop: Spacing.four,
  },
  notice: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.two,
    padding: Spacing.three,
    marginTop: Spacing.three,
    borderRadius: Radii.medium,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },
  noticeText: {
    flex: 1,
    color: BulkShareColors.cream,
    fontSize: Typography.label,
    lineHeight: 20,
  },
  backLink: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    padding: Spacing.two,
    marginTop: Spacing.four,
  },
  backText: {
    color: BulkShareColors.white,
    fontSize: Typography.label,
    fontWeight: Typography.weightSemibold,
  },
});
