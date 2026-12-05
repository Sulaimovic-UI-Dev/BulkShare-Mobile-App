import { router } from 'expo-router';
import {
  Image,
  View,
  Text,
  Pressable,
  StyleSheet,
  StatusBar,
} from 'react-native';

import { BulkShareColors } from '@/constants/theme';

export default function SplashScreen() {
  return (
    <View style={styles.background}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.overlay}>
        <View style={styles.brandGroup}>
          <Image
            accessibilityLabel="BulkShare logo"
            source={require('../../assets/images/bulkshare-logo-transparent.png')}
            style={styles.logoImage}
            resizeMode="contain"
          />
          <Text style={styles.subtitle}>
            Foodstuff Group-Buying &{'\n'}Sharing Platform
          </Text>
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Get started"
          onPress={() => router.push('/welcomepage')}
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        >
          <Text style={styles.buttonText}>Get Started</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: BulkShareColors.cream,
  },
  overlay: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandGroup: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingBottom: 100,
  },
  logoImage: {
    width: 280,
    height: 280,
  },
  subtitle: {
    color: BulkShareColors.forest,
    fontSize: 18,
    textAlign: 'center',
    lineHeight: 27,
    marginTop: 8,
  },
  button: {
    position: 'absolute',
    left: 24,
    right: 24,
    bottom: '12%',
    height: 68,
    borderRadius: 34,
    backgroundColor: BulkShareColors.orange,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonPressed: {
    opacity: 0.85,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 28,
    lineHeight: 34,
    fontWeight: '700',
  },
});