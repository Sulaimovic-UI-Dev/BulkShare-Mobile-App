import { StyleSheet, View, type ViewProps } from 'react-native';

import { BulkShareColors, Radii, Spacing } from '@/constants/theme';

export function AppCard({ style, ...props }: ViewProps) {
  return <View style={[styles.card, style]} {...props} />;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: BulkShareColors.surface,
    borderColor: BulkShareColors.border,
    borderRadius: Radii.large,
    borderWidth: StyleSheet.hairlineWidth,
    padding: Spacing.card,
  },
});
