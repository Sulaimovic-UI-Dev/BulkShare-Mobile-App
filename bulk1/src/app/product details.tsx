import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  type ImageSourcePropType,
} from 'react-native';

import { AppButton } from '@/components/ui/app-button';
import { AppCard } from '@/components/ui/app-card';
import { ScreenHeader } from '@/components/ui/screen-header';
import {
  BulkShareColors,
  MaxContentWidth,
  Radii,
  Spacing,
  Typography,
} from '@/constants/theme';

type FoodDetailsParams = {
  productName?: string;
  description?: string;
  pricePerPortion?: string;
  portionsClaimed?: string;
  totalPortions?: string;
  imageKey?: string;
};

const productImages: Record<string, ImageSourcePropType> = {
  rice: require('../../assets/images/rice.png'),
  beans: require('../../assets/images/beans.png'),
  'cooking-oil': require('../../assets/images/cooking oil.png'),
};

const formatNaira = (amount: number) => `₦${amount.toLocaleString('en-NG')}`;

export default function FoodDetailsScreen() {
  const params = useLocalSearchParams<FoodDetailsParams>();
  const [quantity, setQuantity] = useState(1);

  const productName = params.productName?.trim() ?? '';
  const description = params.description?.trim() ?? '';
  const image = params.imageKey ? productImages[params.imageKey] : undefined;
  const pricePerPortion = Number(params.pricePerPortion);
  const portionsClaimed = Number(params.portionsClaimed);
  const totalPortions = Number(params.totalPortions);
  const hasValidListing =
    productName.length > 0 &&
    description.length > 0 &&
    image !== undefined &&
    Number.isSafeInteger(pricePerPortion) &&
    pricePerPortion > 0 &&
    Number.isSafeInteger(portionsClaimed) &&
    Number.isSafeInteger(totalPortions) &&
    totalPortions > 0 &&
    portionsClaimed >= 0 &&
    portionsClaimed <= totalPortions;
  const remainingPortions = hasValidListing
    ? totalPortions - portionsClaimed
    : 0;
  const selectedQuantity =
    remainingPortions > 0 ? Math.min(quantity, remainingPortions) : 0;
  const totalPrice = pricePerPortion * selectedQuantity;
  const progressPercent = hasValidListing
    ? Math.round((portionsClaimed / totalPortions) * 100)
    : 0;
  const canProceed =
    hasValidListing &&
    selectedQuantity >= 1 &&
    selectedQuantity <= remainingPortions;

  const handleProceed = () => {
    if (!canProceed) {
      return;
    }

    router.push({
      pathname: '/payment',
      params: {
        productName,
        imageKey: params.imageKey ?? '',
        quantity: String(selectedQuantity),
        pricePerPortion: String(pricePerPortion),
        totalAmount: String(totalPrice),
      },
    });
  };

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" />
      <ScreenHeader title="Food Details" onBack={() => router.back()} />

      {hasValidListing && image ? (
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.imageFrame}>
            <Image
              source={image}
              resizeMode="contain"
              style={styles.productImage}
            />
            <View style={styles.sampleBadge}>
              <Ionicons
                name="information-circle-outline"
                size={16}
                color={BulkShareColors.forest}
              />
              <Text style={styles.sampleBadgeText}>Sample listing</Text>
            </View>
          </View>

          <View style={styles.productHeading}>
            <Text style={styles.productName}>{productName}</Text>
            <Text style={styles.description}>{description}</Text>
          </View>

          <AppCard style={styles.portionCard}>
            <View style={styles.priceRow}>
              <View>
                <Text style={styles.detailLabel}>Price per portion</Text>
                <Text style={styles.price}>
                  {formatNaira(pricePerPortion)}
                </Text>
              </View>
              <View style={styles.remainingBadge}>
                <Text style={styles.remainingBadgeText}>
                  {remainingPortions} remaining
                </Text>
              </View>
            </View>

            <View style={styles.statsRow}>
              <View style={styles.stat}>
                <Text style={styles.statValue}>{totalPortions}</Text>
                <Text style={styles.statLabel}>Total portions</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.stat}>
                <Text style={styles.statValue}>{portionsClaimed}</Text>
                <Text style={styles.statLabel}>Claimed</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.stat}>
                <Text style={styles.statValue}>{remainingPortions}</Text>
                <Text style={styles.statLabel}>Available</Text>
              </View>
            </View>

            <View style={styles.progressHeader}>
              <Text style={styles.detailLabel}>Group-buy progress</Text>
              <Text style={styles.progressText}>{progressPercent}%</Text>
            </View>
            <View
              accessibilityLabel={`${progressPercent}% of portions claimed`}
              style={styles.progressTrack}
            >
              <View
                style={[
                  styles.progressFill,
                  { width: `${progressPercent}%` },
                ]}
              />
            </View>
          </AppCard>

          <AppCard style={styles.selectionCard}>
            <Text style={styles.selectionTitle}>Select your portions</Text>
            <Text style={styles.selectionHint}>
              Choose how many portions you would like from this group.
            </Text>

            <View style={styles.quantityControl}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Decrease portions"
                accessibilityState={{
                  disabled: selectedQuantity <= 1 || remainingPortions === 0,
                }}
                disabled={selectedQuantity <= 1 || remainingPortions === 0}
                onPress={() =>
                  setQuantity((current) => Math.max(1, current - 1))
                }
                style={[
                  styles.quantityButton,
                  (selectedQuantity <= 1 || remainingPortions === 0) &&
                    styles.quantityButtonDisabled,
                ]}
              >
                <Ionicons
                  name="remove"
                  size={22}
                  color={BulkShareColors.forest}
                />
              </Pressable>
              <Text style={styles.quantityValue}>
                {selectedQuantity} {selectedQuantity === 1 ? 'portion' : 'portions'}
              </Text>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Increase portions"
                accessibilityState={{
                  disabled:
                    remainingPortions === 0 ||
                    selectedQuantity >= remainingPortions,
                }}
                disabled={
                  remainingPortions === 0 ||
                  selectedQuantity >= remainingPortions
                }
                onPress={() =>
                  setQuantity((current) =>
                    Math.min(remainingPortions, current + 1),
                  )
                }
                style={[
                  styles.quantityButton,
                  (remainingPortions === 0 ||
                    selectedQuantity >= remainingPortions) &&
                    styles.quantityButtonDisabled,
                ]}
              >
                <Ionicons
                  name="add"
                  size={22}
                  color={BulkShareColors.forest}
                />
              </Pressable>
            </View>

            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Estimated total</Text>
              <Text style={styles.totalPrice}>{formatNaira(totalPrice)}</Text>
            </View>

            <AppButton
              accessibilityLabel="Proceed to claim selected portions"
              disabled={!canProceed}
              label={
                remainingPortions > 0
                  ? 'Proceed to Claim'
                  : 'No Portions Available'
              }
              onPress={handleProceed}
              style={styles.proceedButton}
              variant="primary"
            />
            <Text style={styles.disclaimer}>
              Sample data only. Continuing will not reserve portions or process
              a payment.
            </Text>
          </AppCard>
        </ScrollView>
      ) : (
        <View style={styles.unavailableContainer}>
          <AppCard style={styles.unavailableCard}>
            <Ionicons
              name="alert-circle-outline"
              size={36}
              color={BulkShareColors.orange}
            />
            <Text style={styles.unavailableTitle}>
              Product details unavailable
            </Text>
            <Text style={styles.description}>
              Return to the list and choose a sample group to view its details.
            </Text>
            <AppButton
              label="Go Back"
              onPress={() => router.back()}
              style={styles.backButton}
              variant="secondary"
            />
          </AppCard>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: BulkShareColors.cream,
  },
  content: {
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    paddingHorizontal: Spacing.screen,
    paddingTop: Spacing.two,
    paddingBottom: Spacing.four,
  },
  imageFrame: {
    height: 210,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    borderRadius: Radii.extraLarge,
    backgroundColor: BulkShareColors.sage,
  },
  productImage: {
    width: '100%',
    height: '100%',
  },
  sampleBadge: {
    position: 'absolute',
    left: Spacing.two,
    top: Spacing.two,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.one,
    borderRadius: Radii.pill,
    backgroundColor: BulkShareColors.surface,
  },
  sampleBadgeText: {
    marginLeft: Spacing.one,
    color: BulkShareColors.forest,
    fontSize: Typography.caption,
    fontWeight: Typography.weightSemibold,
  },
  productHeading: {
    paddingTop: Spacing.three,
    paddingBottom: Spacing.two,
  },
  productName: {
    color: BulkShareColors.text,
    fontSize: Typography.heading,
    lineHeight: 28,
    fontWeight: Typography.weightBold,
  },
  description: {
    marginTop: Spacing.one,
    color: BulkShareColors.muted,
    fontSize: Typography.label,
    lineHeight: 21,
  },
  portionCard: {
    marginTop: Spacing.two,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  detailLabel: {
    color: BulkShareColors.muted,
    fontSize: Typography.caption,
    fontWeight: Typography.weightMedium,
  },
  price: {
    marginTop: Spacing.one,
    color: BulkShareColors.forest,
    fontSize: Typography.heading,
    fontWeight: Typography.weightBold,
  },
  remainingBadge: {
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.one,
    borderRadius: Radii.pill,
    backgroundColor: BulkShareColors.sage,
  },
  remainingBadgeText: {
    color: BulkShareColors.forest,
    fontSize: Typography.caption,
    fontWeight: Typography.weightSemibold,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: Spacing.three,
    paddingVertical: Spacing.two,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: BulkShareColors.border,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    color: BulkShareColors.text,
    fontSize: Typography.body,
    fontWeight: Typography.weightBold,
  },
  statLabel: {
    marginTop: Spacing.half,
    color: BulkShareColors.muted,
    fontSize: Typography.caption,
    textAlign: 'center',
  },
  statDivider: {
    height: 32,
    width: StyleSheet.hairlineWidth,
    backgroundColor: BulkShareColors.border,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: Spacing.three,
    marginBottom: Spacing.two,
  },
  progressText: {
    color: BulkShareColors.forest,
    fontSize: Typography.caption,
    fontWeight: Typography.weightBold,
  },
  progressTrack: {
    height: 8,
    overflow: 'hidden',
    borderRadius: Radii.pill,
    backgroundColor: BulkShareColors.border,
  },
  progressFill: {
    height: '100%',
    borderRadius: Radii.pill,
    backgroundColor: BulkShareColors.forest,
  },
  selectionCard: {
    marginTop: Spacing.three,
  },
  selectionTitle: {
    color: BulkShareColors.forest,
    fontSize: Typography.body,
    fontWeight: Typography.weightBold,
  },
  selectionHint: {
    marginTop: Spacing.one,
    color: BulkShareColors.muted,
    fontSize: Typography.caption,
    lineHeight: 18,
  },
  quantityControl: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: Spacing.three,
    paddingHorizontal: Spacing.two,
    borderRadius: Radii.medium,
    borderWidth: 1,
    borderColor: BulkShareColors.forest,
    backgroundColor: BulkShareColors.sage,
  },
  quantityButton: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radii.small,
    backgroundColor: BulkShareColors.orange,
  },
  quantityButtonDisabled: {
    opacity: 0.45,
  },
  quantityValue: {
    color: BulkShareColors.text,
    fontSize: Typography.body,
    fontWeight: Typography.weightSemibold,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Spacing.three,
  },
  totalLabel: {
    color: BulkShareColors.text,
    fontSize: Typography.body,
    fontWeight: Typography.weightMedium,
  },
  totalPrice: {
    color: BulkShareColors.forest,
    fontSize: Typography.heading,
    fontWeight: Typography.weightBold,
  },
  proceedButton: {
    marginTop: Spacing.three,
    borderRadius: Radii.medium,
  },
  disclaimer: {
    marginTop: Spacing.two,
    color: BulkShareColors.muted,
    fontSize: Typography.caption,
    lineHeight: 17,
    textAlign: 'center',
  },
  unavailableContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.screen,
  },
  unavailableCard: {
    width: '100%',
    maxWidth: 440,
    alignItems: 'center',
  },
  unavailableTitle: {
    marginTop: Spacing.two,
    color: BulkShareColors.text,
    fontSize: Typography.heading,
    fontWeight: Typography.weightBold,
    textAlign: 'center',
  },
  backButton: {
    width: '100%',
    marginTop: Spacing.three,
    borderRadius: Radii.medium,
  },
});