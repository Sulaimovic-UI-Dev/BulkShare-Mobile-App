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
  Alert,
} from 'react-native';

export default function Loginpage() {
  const router = useRouter();
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [loginError, setLoginError] = useState('');

  const handleLogin = () => {
    const normalizedPhone = phone.replace(/[\s()-]/g, '');

    if (!normalizedPhone) {
      setLoginError('Enter your Nigerian phone number.');
      return;
    }

    if (!/^[789]\d{9}$/.test(normalizedPhone)) {
      setLoginError('Enter 10 digits after +234, starting with 7, 8, or 9.');
      return;
    }

    if (!password) {
      setLoginError('Enter your password.');
      return;
    }

    setLoginError('');
    Alert.alert(
      'Demo sign-in',
      'Authentication is not connected. No account or password was verified; continue to the sample Home screen?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Continue', onPress: () => router.push('/tabs/home') },
      ],
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.topSection}>
        <Text style={styles.logo}>
          <Text style={styles.bulk}>Bulk</Text>
          <Text style={styles.share}>Share</Text>
        </Text>
      </View>

      <View style={styles.greenSection}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <Text style={styles.welcome}>Welcome Back</Text>
          <Text style={styles.subtitle}>Log in to your account.</Text>

          <View style={styles.inputRow}>
            <View style={styles.flagBox}>
              <Text style={styles.flag}>🇳🇬</Text>
              <Text style={styles.code}>+234</Text>
            </View>
            <TextInput
              accessibilityLabel="Nigerian phone number"
              style={styles.phoneInput}
              placeholder="Enter Phone Number"
              placeholderTextColor="#ccc"
              value={phone}
              onChangeText={(value) => {
                setPhone(value);
                setLoginError('');
              }}
              keyboardType="phone-pad"
            />
          </View>

          <TextInput
            accessibilityLabel="Password"
            style={styles.input}
            placeholder="Enter Password"
            placeholderTextColor="#ccc"
            value={password}
            onChangeText={(value) => {
              setPassword(value);
              setLoginError('');
            }}
            secureTextEntry
          />
          {loginError ? (
            <Text accessibilityLiveRegion="polite" style={styles.loginError}>
              {loginError}
            </Text>
          ) : null}

          <View style={styles.row}>
            <Pressable
              accessibilityRole="checkbox"
              accessibilityState={{ checked: rememberMe }}
              accessibilityLabel="Remember me"
              style={styles.rememberRow}
              onPress={() => setRememberMe((current) => !current)}
            >
              <View
                style={[styles.checkbox, rememberMe && styles.checkboxChecked]}
              />
              <Text style={styles.rememberText}>Remember me</Text>
            </Pressable>

            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Forgot password"
              onPress={() => router.push('/forgotpage')}
            >
              <Text style={styles.forgot}>Forgot Password?</Text>
            </Pressable>
          </View>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Log In to the Demo"
            style={styles.loginButton}
            onPress={handleLogin}
          >
            <Text style={styles.loginText}>Log In</Text>
          </Pressable>
          <Text style={styles.demoNotice}>
            Demo sign-in only. Credentials are not authenticated.
          </Text>

          <View style={styles.divider}>
            <View style={styles.line} />
            <Text style={styles.or}>or</Text>
            <View style={styles.line} />
          </View>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Continue with Google demo"
            style={styles.socialButton}
            onPress={() => router.push('/google')}
          >
            <Text style={styles.socialText}>Continue with Google</Text>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Continue with Apple demo"
            style={styles.socialButton}
            onPress={() => router.push('/apple')}
          >
            <Text style={styles.socialText}>Continue with Apple</Text>
          </Pressable>

          <View style={styles.signupRow}>
            <Text style={styles.noAccount}>Don't have an account? </Text>
            <Pressable
              accessibilityRole="button"
              style={styles.socialButton}
              onPress={() => router.push('/signup')}
            >
              <Text style={styles.signup}>Sign Up</Text>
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
    backgroundColor: '#F8F4E8',
  },
  topSection: {
    height: 180,
    justifyContent: 'flex-end',
    paddingHorizontal: 25,
    paddingBottom: 20,
  },
  logo: {
    fontSize: 38,
    fontWeight: 'bold',
  },
  bulk: {
    color: '#2E7D32',
  },
  share: {
    color: '#F57C00',
  },
  greenSection: {
    flex: 1,
    backgroundColor: '#1B5E20',
    borderTopLeftRadius: 0,
    borderTopRightRadius: 120,
    paddingHorizontal: 25,
    paddingTop: 30,
  },
  welcome: {
    fontSize: 26,
    fontWeight: 'bold',
    color: 'white',
  },
  subtitle: {
    color: '#ccc',
    marginBottom: 25,
    marginTop: 4,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#4CAF50',
    marginBottom: 20,
    paddingBottom: 8,
  },
  flagBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 10,
  },
  flag: {
    fontSize: 18,
    marginRight: 6,
  },
  code: {
    color: 'white',
    fontSize: 16,
  },
  phoneInput: {
    flex: 1,
    color: 'white',
    fontSize: 16,
  },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: '#4CAF50',
    color: 'white',
    fontSize: 16,
    paddingVertical: 12,
    marginBottom: 15,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
  },
  rememberRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 18,
    height: 18,
    borderWidth: 1,
    borderColor: '#ccc',
    marginRight: 8,
  },
  checkboxChecked: {
    backgroundColor: '#F57C00',
  },
  rememberText: {
    color: 'white',
    fontSize: 14,
  },
  forgot: {
    color: '#E0E0E0',
    fontSize: 14,
    textDecorationLine: 'underline',
  },
  loginButton: {
    backgroundColor: '#F5A623',
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: 'center',
    marginBottom: 25,
  },
  loginText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  loginError: {
    color: '#FFD4D4',
    fontSize: 13,
    marginTop: -8,
    marginBottom: 12,
  },
  demoNotice: {
    color: '#E0E0E0',
    fontSize: 12,
    textAlign: 'center',
    marginTop: -16,
    marginBottom: 18,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#4CAF50',
  },
  or: {
    color: '#ccc',
    marginHorizontal: 10,
  },
  socialButton: {
    borderWidth: 1,
    borderColor: '#4CAF50',
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: 'center',
    marginBottom: 12,
  },
  socialText: {
    color: 'white',
    fontSize: 16,
  },
  signupRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 30,
  },
  noAccount: {
    color: '#ccc',
  },
  signup: {
    color: '#4CAF50',
    fontWeight: '600',
  },
});