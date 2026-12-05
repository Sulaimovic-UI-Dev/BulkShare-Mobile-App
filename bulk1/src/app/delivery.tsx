import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import {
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

type DeliveryParams = {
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

const DELIVERY_STAGES = [
  'Order Confirmed',
  'Preparing Order',
  'Out for Delivery',
  'Delivered',
] as const;

const formatNaira = (amount: number) => `₦${amount.toLocaleString('en-NG')}`;

export default function DeliveryScreen() {
  const params = useLocalSearchParams<DeliveryParams>();
  const [delivered, setDelivered] = useState(false);
  const [confirmPromptVisible, setConfirmPromptVisible] = useState(false);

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
  const activeStageIndex = delivered ? DELIVERY_STAGES.length - 1 : 2;

  const confirmDelivery = () => {
    if (delivered) {
      return;
    }

    setDelivered(true);
    setConfirmPromptVisible(false);
  };

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" />
      <ScreenHeader title="Delivery Details" onBack={() => router.back()} />

      {hasValidOrder && image ? (
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.subtitle}>
            Review your sample order and delivery progress. This screen is a
            frontend demonstration only.
          </Text>

          <AppCard style={styles.orderCard}>
            <Image
              accessibilityLabel={`${productName} product`}
              source={image}
              resizeMode="contain"
              style={styles.productImage}
            />
            <Text style={styles.productName}>{productName}</Text>
            <Text style={styles.portionText}>
              {quantity} {quantity === 1 ? 'portion' : 'portions'} (
              {portionDescription})
            </Text>

            <View style={styles.orderFacts}>
              <InfoRow label="Order reference" value={orderReference} />
              <InfoRow label="Order date" value={orderDate} />
              <InfoRow label="Order status" value={`${orderStatus} · sample`} />
              <InfoRow
                label="Delivery status"
                value={
                  delivered
                    ? 'Delivered · demo'
                    : 'Out for Delivery · demo'
                }
              />
              <InfoRow
                label="Order total"
                value={formatNaira(totalAmount)}
                emphasize
              />
            </View>
          </AppCard>

          <AppCard style={styles.deliveryInfoCard}>
            <View style={styles.sectionHeading}>
              <View style={styles.sectionIcon}>
                <Ionicons
                  name="location-outline"
                  size={21}
                  color={BulkShareColors.white}
                />
              </View>
              <View style={styles.sectionHeadingText}>
                <Text style={styles.sectionTitle}>Delivery information</Text>
                <Text style={styles.sectionSubtitle}>
                  Placeholder details · no delivery is scheduled
                </Text>
              </View>
            </View>

            <InfoRow
              label="Recipient (demo)"
              value="Not provided · placeholder"
            />
            <InfoRow
              label="Delivery address"
              value="No address provided · placeholder"
            />
            <InfoRow
              label="Contact number"
              value="Not provided · placeholder"
            />
            <InfoRow
              label="Demo estimate"
              value="Not scheduled · placeholder"
            />

            <View style={styles.instructionsBox}>
              <Ionicons
                name="information-circle-outline"
                size={20}
                color={BulkShareColors.forest}
              />
              <Text style={styles.instructionsText}>
                Delivery instructions have not been provided. Add valid
                recipient and delivery details when a real delivery service is
                connected.
              </Text>
            </View>
          </AppCard>

          <AppCard style={styles.progressCard}>
            <View style={styles.progressHeader}>
              <View style={styles.sectionHeadingText}>
                <Text style={styles.sectionTitle}>Delivery progress</Text>
                <Text style={styles.sectionSubtitle}>
                  {delivered
                    ? 'Demo delivery marked complete'
                    : 'Current demo stage: Out for Delivery'}
                </Text>
              </View>
              <StatusBadge
                label={delivered ? 'Delivered · demo' : 'Demo tracking'}
                tone={delivered ? 'success' : 'warning'}
              />
            </View>

            <View style={styles.stageList}>
              {DELIVERY_STAGES.map((stage, index) => {
                const isComplete = index < activeStageIndex || delivered;
                const isCurrent = !delivered && index === activeStageIndex;

                return (
                  <View key={stage} style={styles.stageRow}>
                    <View style={styles.stageMarkerColumn}>
                      <View
                        style={[
                          styles.stageMarker,
                          isComplete && styles.stageMarkerComplete,
                          isCurrent && styles.stageMarkerCurrent,
                        ]}
                      >
                        <Ionicons
                          name={
                            isComplete
                              ? 'checkmark'
                              : isCurrent
                                ? 'navigate'
                                : 'ellipse-outline'
                          }
                          size={isComplete || isCurrent ? 15 : 12}
                          color={
                            isComplete || isCurrent
                              ? BulkShareColors.white
                              : BulkShareColors.muted
                          }
                        />
                      </View>
                      {index < DELIVERY_STAGES.length - 1 ? (
                        <View
                          style={[
                            styles.stageConnector,
                            index < activeStageIndex &&
                              styles.stageConnectorComplete,
                          ]}
                        />
                      ) : null}
                    </View>
                    <View style={styles.stageDetails}>
                      <Text
                        style={[
                          styles.stageTitle,
                          (isComplete || isCurrent) && styles.stageTitleActive,
                        ]}
                      >
                        {stage}
                      </Text>
                      <Text style={styles.stageStatus}>
                        {isComplete
                          ? 'Complete · demo'
                          : isCurrent
                            ? 'In progress · demo'
                            : 'Pending · demo'}
                      </Text>
                    </View>
                  </View>
                );
              })}
            </View>

            <Text style={styles.trackingDisclaimer}>
              This tracker is not connected to a courier or live delivery
              service.
            </Text>
          </AppCard>

          {delivered ? (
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
                Delivered · demo state only. No real delivery was confirmed.
              </Text>
            </View>
          ) : (
            <AppButton
              accessibilityLabel="Confirm demo delivery"
              label="Confirm Delivery"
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
              Return to Orders and open Delivery Details from the sample order.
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
                name="car-outline"
                size={26}
                color={BulkShareColors.forest}
              />
            </View>
            <Text style={styles.confirmTitle}>Confirm demo delivery?</Text>
            <Text style={styles.confirmMessage}>
              This only updates the screen. It does not confirm a real delivery
              or update your order.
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
                onPress={confirmDelivery}
                style={[styles.confirmAction, styles.acceptAction]}
              >
                <Text style={styles.acceptActionText}>Confirm Delivery</Text>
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
  productName: {
    marginTop: Spacing.two,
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
  orderFacts: {
    marginTop: Spacing.three,
    paddingTop: Spacing.one,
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
  deliveryInfoCard: {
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
  instructionsBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: Spacing.two,
    padding: Spacing.two,
    borderRadius: Radii.medium,
    backgroundColor: BulkShareColors.sage,
  },
  instructionsText: {
    flex: 1,
    marginLeft: Spacing.two,
    color: BulkShareColors.forest,
    fontSize: Typography.caption,
    lineHeight: 18,
  },
  progressCard: {
    marginTop: Spacing.three,
  },
  progressHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.two,
  },
  stageList: {
    marginTop: Spacing.one,
  },
  stageRow: {
    minHeight: 64,
    flexDirection: 'row',
  },
  stageMarkerColumn: {
    width: 30,
    alignItems: 'center',
    marginRight: Spacing.two,
  },
  stageMarker: {
    zIndex: 1,
    width: 26,
    height: 26,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: BulkShareColors.border,
    borderRadius: Radii.pill,
    backgroundColor: BulkShareColors.surfaceMuted,
  },
  stageMarkerComplete: {
    borderColor: BulkShareColors.forest,
    backgroundColor: BulkShareColors.forest,
  },
  stageMarkerCurrent: {
    borderColor: BulkShareColors.orange,
    backgroundColor: BulkShareColors.orange,
  },
  stageConnector: {
    position: 'absolute',
    top: 26,
    bottom: -1,
    width: 2,
    backgroundColor: BulkShareColors.border,
  },
  stageConnectorComplete: {
    backgroundColor: BulkShareColors.forest,
  },
  stageDetails: {
    flex: 1,
    paddingBottom: Spacing.two,
  },
  stageTitle: {
    color: BulkShareColors.muted,
    fontSize: Typography.label,
    fontWeight: Typography.weightMedium,
  },
  stageTitleActive: {
    color: BulkShareColors.forest,
    fontWeight: Typography.weightBold,
  },
  stageStatus: {
    marginTop: Spacing.half,
    color: BulkShareColors.muted,
    fontSize: Typography.caption,
  },
  trackingDisclaimer: {
    marginTop: Spacing.one,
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
