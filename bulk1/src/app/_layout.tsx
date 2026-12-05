import { Stack } from 'expo-router';

import { BulkShareColors } from '@/constants/theme';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: BulkShareColors.cream },
      }}
    />
  );
}
