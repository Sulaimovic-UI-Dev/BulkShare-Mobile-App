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

type RedemptionParams = {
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

const DEMO_REDEMPTION_CODE = 'DEMO-001-4821';
const formatNaira = (amount: number) => `₦${amount.toLocaleString('en-NG')}`;

export default function RedemptionScreen() {
  const params = useLocalSearchParams<RedemptionParams>();
  const [redeemed, setRedeemed] = useState(false);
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
      await Clipboard.setStringAsync(DEMO_REDEMPTION_CODE);
      setCodeCopied(true);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Unknown clipboard error.';
      Alert.alert('Unable to copy code', message);
    }
  };

  const confirmRedemption = () => {
    if (redeemed) {
      return;
    }

    setRedeemed(true);
    setConfirmPromptVisible(false);
  };

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" />
      <ScreenHeader title="Redeem Your Order" onBack={() => router.back()} />

      {hasValidOrder && image ? (
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.subtitle}>
            Present your demo code to the seller or authorised collection
            personnel to redeem this sample order.
          </Text>

          <AppCard style={styles.productCard}>
            <Image
              source={image}
              resizeMode="contain"
              style={styles.productImage}
            />
            <Text style={styles.productName}>{productName}</Text>
            <Text style={styles.portionText}>
              {quantity} {quantity === 1 ? 'portion' : 'portions'} (
              {portionDescription})
            </Text>
          </AppCard>

          <AppCard style={styles.orderCard}>
            <View style={styles.sectionHeading}>
              <View style={styles.sectionIcon}>
                <Ionicons
                  name="receipt-outline"
                  size={21}
                  color={BulkShareColors.white}
                />
              </View>
              <View style={styles.sectionHeadingText}>
                <Text style={styles.sectionTitle}>Order information</Text>
                <Text style={styles.sectionSubtitle}>
                  Sample order details
                </Text>
              </View>
            </View>

            <InfoRow label="Order reference" value={orderReference} />
            <InfoRow label="Order date" value={orderDate} />
            <InfoRow label="Order status" value={`${orderStatus} · sample`} />
            <InfoRow
              label="Redemption status"
              value={redeemed ? 'Order Redeemed · demo' : 'Ready to Redeem · demo'}
            />
            <InfoRow
              label="Order total"
              value={formatNaira(totalAmount)}
              emphasize
            />
          </AppCard>

          <AppCard style={styles.codeCard}>
            <View style={styles.sectionHeading}>
              <View style={styles.sectionIcon}>
                <Ionicons
                  name="ticket-outline"
                  size={21}
                  color={BulkShareColors.white}
                />
              </View>
              <View style={styles.sectionHeadingText}>
                <Text style={styles.sectionTitle}>Redemption code</Text>
                <Text style={styles.sectionSubtitle}>
                  DEMO REDEMPTION CODE · not valid for real orders
                </Text>
              </View>
            </View>

            <View style={styles.codeBox}>
              <Text style={styles.codeLabel}>DEMO REDEMPTION CODE</Text>
              <Text selectable style={styles.codeValue}>
                {DEMO_REDEMPTION_CODE}
              </Text>
            </View>
            <AppButton
              accessibilityLabel="Copy demo redemption code"
              label={codeCopied ? 'Demo Code Copied' : 'Copy Redemption Code'}
              onPress={copyDemoCode}
              style={styles.copyButton}
              variant="outline"
            />
            {codeCopied ? (
              <Text
                accessibilityLiveRegion="polite"
                style={styles.copiedMessage}
              >
                Demo redemption code copied.
              </Text>
            ) : null}
          </AppCard>

          <AppCard style={styles.instructionsCard}>
            <Text style={styles.sectionTitle}>How to redeem</Text>
            <InstructionRow
              number="1"
              text="Show the demo code to the seller or authorised collection personnel."
            />
            <InstructionRow
              number="2"
              text="Confirm the product and portions match your order details."
            />
            <InstructionRow
              number="3"
              text="Only complete this demonstration after the order has been handed over."
            />
            <Text style={styles.demoDisclaimer}>
              This is a frontend demonstration. The code does not authorise a
              real collection or verify a transaction.
            </Text>
          </AppCard>

          {redeemed ? (
            <View
              accessibilityLiveRegion="polite"
              style={styles.completedNotice}
            >
              <Ionicons
                name="checkmark-circle"
                size={22}
                color={BulkShareColors.forest}
              />
              <Text style={styles.completedText}>
                Order Redeemed · demo state only. No real order was changed.
              </Text>
            </View>
          ) : (
            <AppButton
              accessibilityLabel="Confirm demo redemption"
              label="Confirm Redemption"
              onPress={() => setConfirmPromptVisible(true)}
              style={styles.confirmButton}
              variant="primary"
            />
          )}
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
              Order details unavailable
            </Text>
            <Text style={styles.unavailableText}>
              Return to Orders and open Redeem Your Order from the sample order.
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
                name="checkmark-done-outline"
                size={26}
                color={BulkShareColors.forest}
              />
            </View>
            <Text style={styles.confirmTitle}>Confirm demo redemption?</Text>
            <Text style={styles.confirmMessage}>
              This only updates the screen. It does not redeem a real order or
              verify that foodstuff was collected.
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
                onPress={confirmRedemption}
                style={[styles.confirmAction, styles.acceptAction]}
              >
                <Text style={styles.acceptActionText}>Confirm Redemption</Text>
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

function InstructionRow({ number, text }: { number: string; text: string }) {
  return (
    <View style={styles.instructionRow}>
      <View style={styles.instructionNumber}>
        <Text style={styles.instructionNumberText}>{number}</Text>
      </View>
      <Text style={styles.instructionText}>{text}</Text>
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
  productCard: {
    borderWidth: 1,
    borderColor: BulkShareColors.forest,
  },
  productImage: {
    width: '100%',
    height: 210,
    borderRadius: Radii.large,
    backgroundColor: BulkShareColors.sage,
  },
  productName: {
    marginTop: Spacing.three,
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
  orderCard: {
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
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingVertical: Spacing.two,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderColor: BulkShareColors.border,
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
  codeCard: {
    marginTop: Spacing.three,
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
    letterSpacing: 2,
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
  instructionsCard: {
    marginTop: Spacing.three,
  },
  instructionRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: Spacing.two,
  },
  instructionNumber: {
    width: 26,
    height: 26,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.two,
    borderRadius: Radii.pill,
    backgroundColor: BulkShareColors.sage,
  },
  instructionNumberText: {
    color: BulkShareColors.forest,
    fontSize: Typography.caption,
    fontWeight: Typography.weightBold,
  },
  instructionText: {
    flex: 1,
    color: BulkShareColors.text,
    fontSize: Typography.label,
    lineHeight: 20,
  },
  demoDisclaimer: {
    marginTop: Spacing.three,
    color: BulkShareColors.muted,
    fontSize: Typography.caption,
    lineHeight: 18,
  },
  confirmButton: {
    marginTop: Spacing.three,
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
