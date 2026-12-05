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

type SocialSignInUnavailableProps = {
  provider: 'Apple' | 'Google';
};

export function SocialSignInUnavailable({
  provider,
}: SocialSignInUnavailableProps) {
  return (
    <View style={styles.screen}>
      <ScreenHeader
        title={`${provider} Sign-In`}
        onBack={() => router.replace('/loginpage')}
      />
      <View style={styles.content}>
        <AppCard style={styles.card}>
          <Ionicons
            name="information-circle-outline"
            size={38}
            color={BulkShareColors.forest}
          />
          <Text style={styles.title}>Sign-in unavailable</Text>
          <Text style={styles.message}>
            {provider} sign-in is not connected in this demo. No account was
            created or verified.
          </Text>
          <AppButton
            label="Back to Login"
            onPress={() => router.replace('/loginpage')}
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
