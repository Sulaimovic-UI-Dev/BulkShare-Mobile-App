import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { BulkShareColors, Radii, Spacing, Typography } from '@/constants/theme';

type BadgeTone = 'success' | 'warning' | 'neutral';

type StatusBadgeProps = {
  label: string;
  tone?: BadgeTone;
  style?: StyleProp<ViewStyle>;
};

export function StatusBadge({ label, tone = 'neutral', style }: StatusBadgeProps) {
  const variant = badgeVariants[tone];

  return (
    <View style={[styles.badge, variant.container, style]}>
      <Text style={[styles.label, variant.label]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.one,
    borderRadius: Radii.pill,
  },
  label: {
    fontSize: Typography.caption,
    fontWeight: Typography.weightSemibold,
  },
  success: {
    backgroundColor: BulkShareColors.sage,
  },
  successLabel: {
    color: BulkShareColors.forest,
  },
  warning: {
    backgroundColor: BulkShareColors.warning,
  },
  warningLabel: {
    color: BulkShareColors.orangeDark,
  },
  neutral: {
    backgroundColor: BulkShareColors.surfaceMuted,
  },
  neutralLabel: {
    color: BulkShareColors.muted,
  },
});

const badgeVariants = {
  success: {
    container: styles.success,
    label: styles.successLabel,
  },
  warning: {
    container: styles.warning,
    label: styles.warningLabel,
  },
  neutral: {
    container: styles.neutral,
    label: styles.neutralLabel,
  },
};
