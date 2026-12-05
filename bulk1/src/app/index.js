import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import {
  ImageBackground,
  View,
  Text,
  Pressable,
  StyleSheet,
  StatusBar,
} from 'react-native';

const BRAND_GREEN = '#079A55';
const BRAND_ORANGE = '#F58220';

export default function SplashScreen() {
  return (
    <ImageBackground
      source={require('../../assets/images/market.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <StatusBar barStyle="dark-content" />
      <View style={styles.overlay}>
        <View style={styles.brandGroup}>
          <Ionicons name="basket-outline" size={66} color={BRAND_GREEN} />
          <Text style={styles.logo}>
            <Text style={styles.brandGreen}>Bulk</Text>
            <Text style={styles.share}>Share</Text>
          </Text>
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
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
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
  logo: {
    marginTop: 14,
    fontSize: 38,
    lineHeight: 46,
    fontWeight: '700',
  },
  brandGreen: {
    color: BRAND_GREEN,
  },
  share: {
    color: BRAND_ORANGE,
  },
  subtitle: {
    color: '#FFFFFF',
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
    backgroundColor: BRAND_ORANGE,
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