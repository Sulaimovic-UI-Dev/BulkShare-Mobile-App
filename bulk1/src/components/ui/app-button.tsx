import {
  Pressable,
  StyleSheet,
  Text,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { BulkShareColors, Radii, Spacing, Typography } from '@/constants/theme';

type ButtonVariant = 'primary' | 'secondary' | 'outline';

type AppButtonProps = {
  label: string;
  onPress: NonNullable<PressableProps['onPress']>;
  variant?: ButtonVariant;
  disabled?: boolean;
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
};

export function AppButton({
  label,
  onPress,
  variant = 'primary',
  disabled = false,
  accessibilityLabel,
  style,
}: AppButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        buttonVariants[variant],
        pressed && !disabled && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}
    >
      <Text style={[styles.label, labelVariants[variant]]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 48,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    borderRadius: Radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primary: {
    backgroundColor: BulkShareColors.orange,
  },
  secondary: {
    backgroundColor: BulkShareColors.forest,
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: BulkShareColors.forest,
  },
  label: {
    fontSize: Typography.body,
    fontWeight: Typography.weightSemibold,
  },
  primaryLabel: {
    color: BulkShareColors.white,
  },
  secondaryLabel: {
    color: BulkShareColors.white,
  },
  outlineLabel: {
    color: BulkShareColors.forest,
  },
  pressed: {
    opacity: 0.82,
  },
  disabled: {
    opacity: 0.5,
  },
});

const buttonVariants = {
  primary: styles.primary,
  secondary: styles.secondary,
  outline: styles.outline,
};

const labelVariants = {
  primary: styles.primaryLabel,
  secondary: styles.secondaryLabel,
  outline: styles.outlineLabel,
};
