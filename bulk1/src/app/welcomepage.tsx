import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { StatusBar, StyleSheet, Text, View } from 'react-native';

import { AppButton } from '@/components/ui/app-button';
import { BulkShareColors, Spacing, Typography } from '@/constants/theme';

const BRAND_GREEN = '#079A55';

export default function Welcomepage() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.brandGroup}>
        <Ionicons
          accessibilityLabel="BulkShare basket"
          name="basket-outline"
          size={66}
          color={BRAND_GREEN}
        />
        <Text style={styles.logo}>
          <Text style={styles.bulk}>Bulk</Text>
          <Text style={styles.share}>Share</Text>
        </Text>
      </View>

      <AppButton
        accessibilityLabel="Continue to log in"
        label="Continue"
        onPress={() => router.push('/loginpage')}
        style={styles.continueButton}
        variant="secondary"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101010',
  },
  brandGroup: {
    position: 'absolute',
    top: '35%',
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  logo: {
    marginTop: Spacing.two,
    fontSize: Typography.display,
    lineHeight: 44,
    fontWeight: Typography.weightBold,
  },
  bulk: {
    color: BRAND_GREEN,
  },
  share: {
    color: BulkShareColors.orange,
  },
  continueButton: {
    position: 'absolute',
    left: Spacing.four,
    right: Spacing.four,
    bottom: '12%',
    minHeight: 56,
    backgroundColor: BRAND_GREEN,
  },
});
