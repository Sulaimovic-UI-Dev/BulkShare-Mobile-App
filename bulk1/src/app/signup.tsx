import { useRef, useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import {
  Alert,
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  StatusBar,
  ScrollView,
  useWindowDimensions,
} from 'react-native';
import { useRouter } from 'expo-router';

import { BulkShareColors, Radii, Spacing, Typography } from '@/constants/theme';

const BRAND_GREEN = '#079A55';

export default function SignUpScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agree, setAgree] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isSubmittingRef = useRef(false);

  const handleSignUp = () => {
    if (isSubmittingRef.current) {
      return;
    }

    isSubmittingRef.current = true;
    setIsSubmitting(true);

    try {
      const trimmedName = fullName.trim();
      const normalizedPhone = phone.replace(/[\s()-]/g, '');

      if (!trimmedName) {
        Alert.alert('Missing information', 'Please enter your full name.');
        return;
      }

      if (!normalizedPhone) {
        Alert.alert('Missing information', 'Please enter your Nigerian phone number.');
        return;
      }

      if (!/^[789]\d{9}$/.test(normalizedPhone)) {
        Alert.alert(
          'Invalid phone number',
          'Enter a valid Nigerian mobile number: 10 digits after +234, without the leading 0.',
        );
        return;
      }

      if (!password) {
        Alert.alert('Missing information', 'Please enter a password.');
        return;
      }

      if (password.length < 8) {
        Alert.alert('Password too short', 'Your password must be at least 8 characters long.');
        return;
      }

      if (!confirmPassword) {
        Alert.alert('Missing information', 'Please confirm your password.');
        return;
      }

      if (password !== confirmPassword) {
        Alert.alert('Passwords do not match', 'Please make sure both password fields match.');
        return;
      }

      if (!agree) {
        Alert.alert('Terms required', 'Please accept the Terms & Conditions to continue.');
        return;
      }

      Alert.alert(
        'Details validated',
        'Your details are valid, but registration is not connected yet. No account has been created.',
      );
    } finally {
      isSubmittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* Top Cream Section */}
      <View style={styles.topSection}>
        <Text style={styles.logo}>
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
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.title}>Create Account</Text>
          <Text style={styles.subtitle}>Let’s get you started</Text>

          {/* Full Name */}
          <TextInput
            style={styles.input}
            accessibilityLabel="Full name"
            placeholder="Full Name"
            placeholderTextColor={styles.inputPlaceholder.color}
            value={fullName}
            onChangeText={setFullName}
          />

          {/* Phone Number */}
          <View style={styles.inputRow}>
            <Text style={styles.flag}>🇳🇬</Text>
            <Text style={styles.code}>+234</Text>
            <TextInput
              style={styles.phoneInput}
              accessibilityLabel="Nigerian phone number"
              placeholder="Enter Phone Number"
              placeholderTextColor={styles.inputPlaceholder.color}
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
            />
          </View>

          {/* Password */}
          <View style={styles.passwordInputRow}>
            <TextInput
              style={styles.passwordInput}
              accessibilityLabel="Password"
              placeholder="Password"
              placeholderTextColor={styles.inputPlaceholder.color}
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
            />
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={showPassword ? 'Hide password' : 'Show password'}
              onPress={() => setShowPassword(!showPassword)}
              hitSlop={8}
              style={styles.passwordToggle}
            >
              <Ionicons
                name={showPassword ? 'eye-outline' : 'eye-off-outline'}
                size={20}
                color={styles.passwordToggle.color}
              />
            </Pressable>
          </View>

          {/* Confirm Password */}
          <View style={styles.passwordInputRow}>
            <TextInput
              style={styles.passwordInput}
              accessibilityLabel="Confirm password"
              placeholder="Confirm Password"
              placeholderTextColor={styles.inputPlaceholder.color}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry={!showConfirmPassword}
            />
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
              onPress={() => setShowConfirmPassword(!showConfirmPassword)}
              hitSlop={8}
              style={styles.passwordToggle}
            >
              <Ionicons
                name={showConfirmPassword ? 'eye-outline' : 'eye-off-outline'}
                size={20}
                color={styles.passwordToggle.color}
              />
            </Pressable>
          </View>

          {/* Terms & Conditions */}
          <Pressable
            accessibilityRole="checkbox"
            accessibilityState={{ checked: agree }}
            style={styles.termsRow}
            onPress={() => setAgree(!agree)}
          >
            <View style={[styles.checkbox, agree && styles.checkboxChecked]} />
            <Text style={styles.termsText}>I agree to the Terms & Conditions</Text>
          </Pressable>

          {/* Sign Up Button */}
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ disabled: isSubmitting }}
            style={[styles.button, isSubmitting && styles.buttonDisabled]}
            onPress={handleSignUp}
            disabled={isSubmitting}
          >
            <Text style={styles.buttonText}>{isSubmitting ? 'Checking...' : 'Sign up'}</Text>
          </Pressable>

          {/* Already have account */}
          <View style={styles.loginRow}>
            <Text style={styles.alreadyText}>Already have an Account? </Text>
            <Pressable onPress={() => router.push('/loginpage')}>
              <Text style={styles.signIn}>Sign In</Text>
            </Pressable>
          </View>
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
    height: '31%',
    justifyContent: 'flex-end',
    paddingHorizontal: Spacing.four,
    paddingBottom: 60,
  },
  logo: {
    fontSize: 50,
    lineHeight: 58,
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
    paddingTop: Spacing.three,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: Spacing.four,
  },
  title: {
    fontSize: Typography.heading,
    lineHeight: 30,
    fontWeight: Typography.weightSemibold,
    color: BulkShareColors.cream,
  },
  subtitle: {
    color: '#E1E9E2',
    fontSize: Typography.label,
    marginBottom: 32,
    marginTop: Spacing.one,
  },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: '#6E9A80',
    color: BulkShareColors.white,
    fontSize: Typography.body,
    paddingVertical: 10,
    marginBottom: 22,
  },
  inputPlaceholder: {
    color: '#B8CDBE',
  },
  passwordInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#6E9A80',
    marginBottom: 22,
  },
  passwordInput: {
    flex: 1,
    color: BulkShareColors.white,
    fontSize: Typography.body,
    paddingVertical: 10,
  },
  passwordToggle: {
    color: '#B8CDBE',
    paddingLeft: Spacing.two,
    paddingVertical: Spacing.two,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#6E9A80',
    marginBottom: 22,
    paddingBottom: Spacing.two,
  },
  flag: {
    fontSize: 20,
    marginRight: Spacing.one,
  },
  code: {
    color: '#B8CDBE',
    fontSize: Typography.body,
    marginRight: Spacing.two,
  },
  phoneInput: {
    flex: 1,
    color: BulkShareColors.white,
    fontSize: Typography.body,
  },
  termsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 28,
  },
  checkbox: {
    width: 18,
    height: 18,
    borderWidth: 1,
    borderColor: '#D5DED7',
    borderRadius: Radii.small / 3,
    marginRight: Spacing.two,
  },
  checkboxChecked: {
    backgroundColor: BulkShareColors.orange,
  },
  termsText: {
    color: BulkShareColors.cream,
    fontSize: Typography.caption,
  },
  button: {
    backgroundColor: BulkShareColors.orange,
    minHeight: 55,
    paddingVertical: Spacing.two,
    borderRadius: Radii.large,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 48,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    color: BulkShareColors.white,
    fontSize: Typography.heading,
    fontWeight: Typography.weightSemibold,
  },
  loginRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.four,
  },
  alreadyText: {
    color: '#B8CDBE',
    fontSize: Typography.label,
  },
  signIn: {
    color: BulkShareColors.white,
    fontWeight: Typography.weightSemibold,
    fontSize: Typography.label,
  },
});
