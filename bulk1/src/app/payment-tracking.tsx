import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { AppButton } from '@/components/ui/app-button';
import { AppCard } from '@/components/ui/app-card';
import { ScreenHeader } from '@/components/ui/screen-header';
import {
  BulkShareColors,
  MaxContentWidth,
  Spacing,
  Typography,
} from '@/constants/theme';

export default function PaymentTrackingScreen() {
  return (
    <View style={styles.screen}>
      <ScreenHeader
        title="Payment Tracking"
        onBack={() => router.back()}
      />
      <View style={styles.content}>
        <AppCard style={styles.card}>
          <Ionicons
            name="time-outline"
            size={38}
            color={BulkShareColors.forest}
          />
          <Text style={styles.title}>Tracking unavailable</Text>
          <Text style={styles.message}>
            Payment tracking is not connected in this demo. Receipt submissions
            do not create payment records, and no real payments are received or
            tracked.
          </Text>
          <AppButton
            label="Back to Home"
            onPress={() => router.replace('/tabs/home')}
            style={styles.button}
            variant="secondary"
          />
        </AppCard>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: BulkShareColors.cream,
  },
  content: {
    flex: 1,
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    justifyContent: 'center',
    padding: Spacing.three,
  },
  card: {
    alignItems: 'center',
    padding: Spacing.four,
  },
  title: {
    marginTop: Spacing.two,
    color: BulkShareColors.forest,
    fontSize: Typography.heading,
    fontWeight: Typography.weightBold,
  },
  message: {
    marginTop: Spacing.two,
    color: BulkShareColors.muted,
    fontSize: Typography.label,
    lineHeight: 21,
    textAlign: 'center',
  },
  button: {
    alignSelf: 'stretch',
    marginTop: Spacing.three,
  },
});