import { Ionicons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  Image,
  Modal,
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
import { StatusBadge } from '@/components/ui/status-badge';
import {
  BulkShareColors,
  MaxContentWidth,
  Radii,
  Spacing,
  Typography,
} from '@/constants/theme';

type PickupParams = {
  orderReference?: string;
  productName?: string;
  imageKey?: string;
  quantity?: string;
  portionDescription?: string;
  totalAmount?: string;
  orderDate?: string;
  orderStatus?: string;
};

const productImages: Record<string, ImageSourcePropType> = {
  'mama-gold': require('../../assets/images/mama-gold.png'),
};

const DEMO_PICKUP_CODE = 'DEMO-4821';
const DEMO_PICKUP_LOCATION = 'Estate Gate / Office Reception';
const DEMO_PICKUP_WINDOW = 'Saturday, 10:00 AM–2:00 PM';
const formatNaira = (amount: number) => `₦${amount.toLocaleString('en-NG')}`;

export default function PickupScreen() {
  const params = useLocalSearchParams<PickupParams>();
  const [pickupCompleted, setPickupCompleted] = useState(false);
  const [confirmPromptVisible, setConfirmPromptVisible] = useState(false);
  const [codeCopied, setCodeCopied] = useState(false);

  const orderReference = params.orderReference?.trim() ?? '';
  const productName = params.productName?.trim() ?? '';
  const image = params.imageKey ? productImages[params.imageKey] : undefined;
  const quantity = Number(params.quantity);
  const totalAmount = Number(params.totalAmount);
  const portionDescription = params.portionDescription?.trim() ?? '';
  const orderDate = params.orderDate?.trim() ?? '';
  const orderStatus = params.orderStatus?.trim() ?? '';
  const hasValidOrder =
    orderReference.length > 0 &&
    productName.length > 0 &&
    image !== undefined &&
    Number.isSafeInteger(quantity) &&
    quantity > 0 &&
    Number.isSafeInteger(totalAmount) &&
    totalAmount > 0 &&
    portionDescription.length > 0 &&
    orderDate.length > 0 &&
    orderStatus.length > 0;

  const copyDemoCode = async () => {
    try {
      await Clipboard.setStringAsync(DEMO_PICKUP_CODE);
      setCodeCopied(true);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Unknown clipboard error.';
      Alert.alert('Unable to copy code', message);
    }
  };

  const confirmPickup = () => {
    if (pickupCompleted) {
      return;
    }

    setPickupCompleted(true);
    setConfirmPromptVisible(false);
  };

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" />
      <ScreenHeader title="Pickup Details" onBack={() => router.back()} />

      {hasValidOrder && image ? (
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.subtitle}>
            Review your sample order and pickup information before collection.
          </Text>

          <AppCard style={styles.orderCard}>
            <Image
              source={image}
              resizeMode="contain"
              style={styles.productImage}
            />
            <View style={styles.orderHeading}>
              <View style={styles.orderTitleBlock}>
                <Text style={styles.productName}>{productName}</Text>
                <Text style={styles.portionText}>
                  {quantity} {quantity === 1 ? 'portion' : 'portions'} (
                  {portionDescription})
                </Text>
              </View>
              <StatusBadge
                label={`${orderStatus} · sample`}
                tone="success"
                style={styles.orderBadge}
              />
            </View>
            <View style={styles.orderFacts}>
              <InfoRow label="Order reference" value={orderReference} />
              <InfoRow label="Order date" value={orderDate} />
              <InfoRow
                label="Pickup status"
                value={
                  pickupCompleted
                    ? 'Pickup Completed · demo'
                    : 'Not verified · demo'
                }
              />
              <InfoRow
                label="Order total"
                value={formatNaira(totalAmount)}
                emphasize
              />
            </View>
          </AppCard>

          <AppCard style={styles.pickupCard}>
            <View style={styles.sectionHeading}>
              <View style={styles.sectionIcon}>
                <Ionicons
                  name="location-outline"
                  size={21}
                  color={BulkShareColors.white}
                />
              </View>
              <View style={styles.sectionHeadingText}>
                <Text style={styles.sectionTitle}>Pickup information</Text>
                <Text style={styles.sectionSubtitle}>
                  Collection point · demonstration details
                </Text>
              </View>
            </View>

            <InfoRow
              label="Pickup location (demo)"
              value={DEMO_PICKUP_LOCATION}
            />
            <InfoRow label="Pickup date" value="Not scheduled (placeholder)" />
            <InfoRow
              label="Pickup window (demo)"
              value={DEMO_PICKUP_WINDOW}
            />
            <InfoRow
              label="Contact"
              value="Not provided · no phone number configured"
            />

            <View style={styles.instructionBox}>
              <Ionicons
                name="information-circle-outline"
                size={20}
                color={BulkShareColors.forest}
              />
              <Text style={styles.instructionText}>
                The mockup location and time are placeholders only. No real
                collection appointment or contact is set.
              </Text>
            </View>
          </AppCard>

          <AppCard style={styles.verificationCard}>
            <View style={styles.verificationHeader}>
              <View style={styles.sectionHeadingText}>
                <Text style={styles.sectionTitle}>Pickup verification</Text>
                <Text style={styles.sectionSubtitle}>
                  Show this sample code in a demo walkthrough.
                </Text>
              </View>
              <StatusBadge
                label={pickupCompleted ? 'Pickup Completed' : 'DEMO CODE'}
                tone={pickupCompleted ? 'success' : 'warning'}
              />
            </View>

            <View style={styles.codeBox}>
              <Text style={styles.codeLabel}>DEMO CODE</Text>
              <Text selectable style={styles.codeValue}>
                {DEMO_PICKUP_CODE}
              </Text>
            </View>

            <AppButton
              accessibilityLabel="Copy demo pickup code"
              label={codeCopied ? 'Demo Code Copied' : 'Copy Demo Code'}
              onPress={copyDemoCode}
              style={styles.copyButton}
              variant="outline"
            />
            {codeCopied ? (
              <Text
                accessibilityLiveRegion="polite"
                style={styles.copiedMessage}
              >
                Demo code copied to clipboard.
              </Text>
            ) : null}

            <Text style={styles.demoDisclaimer}>
              This code is for demonstration only. It does not verify a real
              order or pickup.
            </Text>

            {pickupCompleted ? (
              <View
                accessibilityLiveRegion="polite"
                style={styles.completedNotice}
              >
                <Ionicons
                  name="checkmark-circle"
                  size={21}
                  color={BulkShareColors.forest}
                />
                <Text style={styles.completedText}>
                  Pickup Completed · demo state only. No physical pickup was
                  verified.
                </Text>
              </View>
            ) : (
              <AppButton
                accessibilityLabel="Confirm demo pickup"
                label="Confirm Pickup"
                onPress={() => setConfirmPromptVisible(true)}
                style={styles.confirmButton}
                variant="primary"
              />
            )}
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
              Pickup details unavailable
            </Text>
            <Text style={styles.unavailableText}>
              Return to Orders and open Pickup Details from the sample order.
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

      <Modal
        animationType="fade"
        transparent
        visible={confirmPromptVisible}
        onRequestClose={() => setConfirmPromptVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <AppCard style={styles.confirmDialog}>
            <View style={styles.confirmIcon}>
              <Ionicons
                name="hand-left-outline"
                size={26}
                color={BulkShareColors.forest}
              />
            </View>
            <Text style={styles.confirmTitle}>Confirm demo pickup?</Text>
            <Text style={styles.confirmMessage}>
              This only changes the screen state. It does not verify a real
              pickup or update an order.
            </Text>
            <View style={styles.confirmActions}>
              <Pressable
                accessibilityRole="button"
                onPress={() => setConfirmPromptVisible(false)}
                style={[styles.confirmAction, styles.cancelAction]}
              >
                <Text style={styles.cancelActionText}>Not Yet</Text>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                onPress={confirmPickup}
                style={[styles.confirmAction, styles.acceptAction]}
              >
                <Text style={styles.acceptActionText}>Confirm Pickup</Text>
              </Pressable>
            </View>
          </AppCard>
        </View>
      </Modal>
    </View>
  );
}

function InfoRow({
  label,
  value,
  emphasize = false,
}: {
  label: string;
  value: string;
  emphasize?: boolean;
}) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={[styles.infoValue, emphasize && styles.emphasizedValue]}>
        {value}
      </Text>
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
  subtitle: {
    marginBottom: Spacing.three,
    color: BulkShareColors.muted,
    fontSize: Typography.label,
    lineHeight: 20,
  },
  orderCard: {
    borderWidth: 1,
    borderColor: BulkShareColors.forest,
  },
  productImage: {
    width: '100%',
    height: 190,
    borderRadius: Radii.large,
    backgroundColor: BulkShareColors.sage,
  },
  orderHeading: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginTop: Spacing.two,
  },
  orderTitleBlock: {
    flex: 1,
    minWidth: 0,
    marginRight: Spacing.two,
  },
  productName: {
    color: BulkShareColors.text,
    fontSize: Typography.heading,
    lineHeight: 28,
    fontWeight: Typography.weightBold,
  },
  portionText: {
    marginTop: Spacing.one,
    color: BulkShareColors.muted,
    fontSize: Typography.label,
  },
  orderBadge: {
    maxWidth: 130,
  },
  orderFacts: {
    marginTop: Spacing.three,
    paddingTop: Spacing.two,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderColor: BulkShareColors.border,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingVertical: Spacing.two,
  },
  infoLabel: {
    flex: 1,
    marginRight: Spacing.two,
    color: BulkShareColors.muted,
    fontSize: Typography.label,
    lineHeight: 20,
  },
  infoValue: {
    flex: 1.3,
    color: BulkShareColors.text,
    fontSize: Typography.label,
    lineHeight: 20,
    fontWeight: Typography.weightSemibold,
    textAlign: 'right',
  },
  emphasizedValue: {
    color: BulkShareColors.forest,
    fontSize: Typography.body,
    fontWeight: Typography.weightBold,
  },
  pickupCard: {
    marginTop: Spacing.three,
  },
  sectionHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.two,
  },
  sectionIcon: {
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.two,
    borderRadius: Radii.medium,
    backgroundColor: BulkShareColors.forest,
  },
  sectionHeadingText: {
    flex: 1,
  },
  sectionTitle: {
    color: BulkShareColors.forest,
    fontSize: Typography.body,
    fontWeight: Typography.weightBold,
  },
  sectionSubtitle: {
    marginTop: Spacing.half,
    color: BulkShareColors.muted,
    fontSize: Typography.caption,
    lineHeight: 17,
  },
  instructionBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: Spacing.two,
    padding: Spacing.two,
    borderRadius: Radii.medium,
    backgroundColor: BulkShareColors.sage,
  },
  instructionText: {
    flex: 1,
    marginLeft: Spacing.two,
    color: BulkShareColors.forest,
    fontSize: Typography.caption,
    lineHeight: 18,
  },
  verificationCard: {
    marginTop: Spacing.three,
  },
  verificationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.two,
  },
  codeBox: {
    alignItems: 'center',
    marginTop: Spacing.two,
    paddingVertical: Spacing.three,
    borderWidth: 1,
    borderColor: BulkShareColors.forest,
    borderRadius: Radii.large,
    backgroundColor: BulkShareColors.sage,
  },
  codeLabel: {
    color: BulkShareColors.forest,
    fontSize: Typography.caption,
    fontWeight: Typography.weightBold,
    letterSpacing: 1,
  },
  codeValue: {
    marginTop: Spacing.one,
    color: BulkShareColors.forestDark,
    fontSize: Typography.title,
    fontWeight: Typography.weightBold,
    letterSpacing: 3,
  },
  copyButton: {
    marginTop: Spacing.two,
  },
  copiedMessage: {
    marginTop: Spacing.one,
    color: BulkShareColors.forest,
    fontSize: Typography.caption,
    textAlign: 'center',
  },
  demoDisclaimer: {
    marginTop: Spacing.two,
    color: BulkShareColors.muted,
    fontSize: Typography.caption,
    lineHeight: 18,
    textAlign: 'center',
  },
  confirmButton: {
    marginTop: Spacing.three,
    borderRadius: Radii.medium,
  },
  completedNotice: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: Spacing.three,
    padding: Spacing.two,
    borderRadius: Radii.medium,
    backgroundColor: BulkShareColors.sage,
  },
  completedText: {
    flex: 1,
    marginLeft: Spacing.two,
    color: BulkShareColors.forest,
    fontSize: Typography.caption,
    lineHeight: 18,
    fontWeight: Typography.weightSemibold,
  },
  unavailableContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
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
  unavailableText: {
    marginTop: Spacing.one,
    color: BulkShareColors.muted,
    fontSize: Typography.label,
    lineHeight: 20,
    textAlign: 'center',
  },
  backButton: {
    width: '100%',
    marginTop: Spacing.three,
  },
  modalBackdrop: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.screen,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
  },
  confirmDialog: {
    width: '100%',
    maxWidth: 420,
    alignItems: 'center',
    padding: Spacing.four,
  },
  confirmIcon: {
    width: 52,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radii.pill,
    backgroundColor: BulkShareColors.sage,
  },
  confirmTitle: {
    marginTop: Spacing.two,
    color: BulkShareColors.text,
    fontSize: Typography.heading,
    fontWeight: Typography.weightBold,
    textAlign: 'center',
  },
  confirmMessage: {
    marginTop: Spacing.one,
    color: BulkShareColors.muted,
    fontSize: Typography.label,
    lineHeight: 20,
    textAlign: 'center',
  },
  confirmActions: {
    flexDirection: 'row',
    width: '100%',
    marginTop: Spacing.three,
    gap: Spacing.two,
  },
  confirmAction: {
    flex: 1,
    minHeight: 46,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.two,
    borderRadius: Radii.medium,
  },
  cancelAction: {
    borderWidth: 1,
    borderColor: BulkShareColors.forest,
    backgroundColor: BulkShareColors.surface,
  },
  cancelActionText: {
    color: BulkShareColors.forest,
    fontSize: Typography.label,
    fontWeight: Typography.weightSemibold,
  },
  acceptAction: {
    backgroundColor: BulkShareColors.orange,
  },
  acceptActionText: {
    color: BulkShareColors.white,
    fontSize: Typography.label,
    fontWeight: Typography.weightSemibold,
  },
});
