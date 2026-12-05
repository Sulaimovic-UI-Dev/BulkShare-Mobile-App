import { Ionicons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import * as DocumentPicker from 'expo-document-picker';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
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

type PaymentParams = {
  productName?: string;
  imageKey?: string;
  quantity?: string;
  pricePerPortion?: string;
  totalAmount?: string;
};

const productImages: Record<string, ImageSourcePropType> = {
  rice: require('../../assets/images/rice.png'),
  beans: require('../../assets/images/beans.png'),
  'cooking-oil': require('../../assets/images/cooking oil.png'),
};

const DEMO_TIMER_SECONDS = 14 * 60 + 32;
const MAX_RECEIPT_BYTES = 2 * 1024 * 1024;
const DEMO_ACCOUNT_NUMBER = '0000000000';
const IMAGE_MIME_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/heic',
  'image/heif',
];
const IMAGE_FILE_EXTENSIONS = /\.(jpe?g|png|webp|heic|heif)$/i;

const formatNaira = (amount: number) => `₦${amount.toLocaleString('en-NG')}`;

const formatCountdown = (seconds: number) => {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`;
};

const formatFileSize = (size: number) => {
  if (size < 1024) {
    return `${size} B`;
  }

  if (size < 1024 * 1024) {
    return `${Math.round(size / 1024)} KB`;
  }

  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
};

const isPdfReceipt = (asset: DocumentPicker.DocumentPickerAsset) =>
  asset.mimeType?.toLowerCase() === 'application/pdf' ||
  /\.pdf$/i.test(asset.name);

const isImageReceipt = (asset: DocumentPicker.DocumentPickerAsset) =>
  IMAGE_MIME_TYPES.includes(asset.mimeType?.toLowerCase() ?? '') ||
  IMAGE_FILE_EXTENSIONS.test(asset.name);

export default function PaymentScreen() {
  const params = useLocalSearchParams<PaymentParams>();
  const [secondsRemaining, setSecondsRemaining] = useState(DEMO_TIMER_SECONDS);
  const [receipt, setReceipt] =
    useState<DocumentPicker.DocumentPickerAsset | null>(null);
  const [receiptError, setReceiptError] = useState('');
  const [submittedDemo, setSubmittedDemo] = useState(false);

  const productName = params.productName?.trim() ?? '';
  const image = params.imageKey ? productImages[params.imageKey] : undefined;
  const quantity = Number(params.quantity);
  const pricePerPortion = Number(params.pricePerPortion);
  const totalAmount = Number(params.totalAmount);
  const hasValidOrder =
    productName.length > 0 &&
    image !== undefined &&
    Number.isSafeInteger(quantity) &&
    quantity > 0 &&
    Number.isSafeInteger(pricePerPortion) &&
    pricePerPortion > 0 &&
    Number.isSafeInteger(totalAmount) &&
    totalAmount === quantity * pricePerPortion;
  const isExpired = secondsRemaining === 0;

  useEffect(() => {
    if (secondsRemaining === 0) {
      return;
    }

    const timer = setTimeout(
      () => setSecondsRemaining((current) => Math.max(0, current - 1)),
      1000,
    );

    return () => clearTimeout(timer);
  }, [secondsRemaining]);

  const chooseReceipt = async () => {
    setReceiptError('');

    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ['image/*', 'application/pdf'],
        copyToCacheDirectory: true,
        multiple: false,
      });

      if (result.canceled) {
        return;
      }

      const selectedReceipt = result.assets[0];
      if (!selectedReceipt) {
        setReceiptError('No receipt was selected. Please try again.');
        return;
      }

      if (!isPdfReceipt(selectedReceipt) && !isImageReceipt(selectedReceipt)) {
        setReceiptError('Choose a PDF or supported image receipt.');
        return;
      }

      if (typeof selectedReceipt.size !== 'number') {
        setReceiptError(
          'The file size could not be checked. Choose another receipt.',
        );
        return;
      }

      if (selectedReceipt.size > MAX_RECEIPT_BYTES) {
        setReceiptError('The receipt must be 2 MB or smaller.');
        return;
      }

      setReceipt(selectedReceipt);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Unknown file picker error.';
      Alert.alert('Unable to select receipt', message);
    }
  };

  const removeReceipt = () => {
    setReceipt(null);
    setReceiptError('');
    setSubmittedDemo(false);
  };

  const copyToClipboard = async (label: string, value: string) => {
    try {
      await Clipboard.setStringAsync(value);
      Alert.alert(
        'Copied',
        `${label} copied. These are demonstration details, not valid payment instructions.`,
      );
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Unknown clipboard error.';
      Alert.alert('Unable to copy', message);
    }
  };

  const submitDemoPayment = () => {
    if (!receipt) {
      setReceiptError('Upload a receipt before submitting.');
      return;
    }

    if (isExpired) {
      return;
    }

    setSubmittedDemo(true);
  };

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" />
      <ScreenHeader
        title="Complete your Contribution"
        onBack={() => router.back()}
      />

      {hasValidOrder && image ? (
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.timerCard}>
            <View style={styles.timerTopRow}>
              <Text style={styles.timerCaption}>Time remaining to pay</Text>
              <View style={styles.demoPill}>
                <Text style={styles.demoPillText}>DEMO TIMER</Text>
              </View>
            </View>
            <View style={styles.timerBottomRow}>
              <Text
                accessibilityLabel={`Demo countdown ${formatCountdown(secondsRemaining)}`}
                style={styles.timerValue}
              >
                {formatCountdown(secondsRemaining)}
              </Text>
              <Text style={styles.timerStatus}>
                {isExpired ? 'Expired' : 'No portions held'}
              </Text>
            </View>
            <Text style={styles.timerNote}>
              This countdown is for demonstration only. No real order deadline
              or portion hold is active.
            </Text>
          </View>

          {isExpired ? (
            <View style={styles.expiredNotice}>
              <Ionicons
                name="time-outline"
                size={18}
                color={BulkShareColors.orangeDark}
              />
              <Text style={styles.expiredText}>
                Demo timer expired. Nothing was reserved or submitted.
              </Text>
            </View>
          ) : null}

          <AppCard style={styles.orderCard}>
            <Image source={image} resizeMode="cover" style={styles.orderImage} />
            <View style={styles.orderInfo}>
              <Text style={styles.productName}>{productName}</Text>
              <Text style={styles.orderMeta}>
                {quantity} {quantity === 1 ? 'portion' : 'portions'} ·{' '}
                {formatNaira(pricePerPortion)} / portion
              </Text>
            </View>
          </AppCard>

          <AppCard style={styles.transferCard}>
            <View style={styles.amountRow}>
              <Text style={styles.amountLabel}>Amount to Transfer</Text>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Copy amount to transfer"
                onPress={() =>
                  copyToClipboard('Demo transfer amount', String(totalAmount))
                }
                style={styles.amountCopy}
              >
                <Text style={styles.amountValue}>
                  {formatNaira(totalAmount)}
                </Text>
                <Ionicons
                  name="copy-outline"
                  size={17}
                  color={BulkShareColors.forest}
                />
              </Pressable>
            </View>

            <View style={styles.demoWarning}>
              <Ionicons
                name="warning-outline"
                size={20}
                color={BulkShareColors.orangeDark}
              />
              <Text style={styles.demoWarningText}>
                DEMO ONLY — these are placeholders, not valid bank details. Do
                not transfer money.
              </Text>
            </View>

            <View style={styles.accountRow}>
              <Text style={styles.accountLabel}>Account name</Text>
              <Text style={styles.accountValue}>
                BulkShare Demo Account (placeholder)
              </Text>
            </View>
            <View style={styles.accountRow}>
              <Text style={styles.accountLabel}>Bank</Text>
              <Text style={styles.accountValue}>Demo Bank (not real)</Text>
            </View>
            <View style={styles.accountRow}>
              <Text style={styles.accountLabel}>Account number</Text>
              <Text style={styles.accountValue}>{DEMO_ACCOUNT_NUMBER}</Text>
            </View>

            <AppButton
              accessibilityLabel="Copy demonstration account number"
              label="Copy Account Number"
              onPress={() =>
                copyToClipboard('Demo account number', DEMO_ACCOUNT_NUMBER)
              }
              style={styles.copyButton}
              variant="outline"
            />
          </AppCard>

          <View style={styles.escrowNote}>
            <Ionicons
              name="shield-checkmark-outline"
              size={22}
              color={BulkShareColors.forest}
            />
            <Text style={styles.escrowText}>
              This demo does not initiate a bank transfer, hold funds, or
              reserve portions.
            </Text>
          </View>

          <AppCard style={styles.receiptCard}>
            <Text style={styles.receiptHeading}>Upload your payment receipt</Text>
            <Text style={styles.receiptHint}>
              PDF or image · Maximum file size 2 MB
            </Text>

            {receipt ? (
              <View style={styles.selectedReceipt}>
                {isImageReceipt(receipt) ? (
                  <Image
                    source={{ uri: receipt.uri }}
                    resizeMode="cover"
                    style={styles.receiptPreview}
                  />
                ) : (
                  <View style={styles.pdfPreview}>
                    <Ionicons
                      name="document-text-outline"
                      size={28}
                      color={BulkShareColors.forest}
                    />
                  </View>
                )}
                <View style={styles.receiptFileInfo}>
                  <Text numberOfLines={1} style={styles.receiptFileName}>
                    {receipt.name}
                  </Text>
                  <Text style={styles.receiptFileMeta}>
                    {isPdfReceipt(receipt) ? 'PDF' : 'Image'} ·{' '}
                    {formatFileSize(receipt.size ?? 0)}
                  </Text>
                </View>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Remove selected receipt"
                  onPress={removeReceipt}
                  hitSlop={8}
                  style={styles.removeReceipt}
                >
                  <Ionicons
                    name="close-circle"
                    size={24}
                    color={BulkShareColors.orangeDark}
                  />
                </Pressable>
              </View>
            ) : (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Choose an image or PDF receipt"
                onPress={chooseReceipt}
                style={styles.uploadArea}
              >
                <Ionicons
                  name="cloud-upload-outline"
                  size={28}
                  color={BulkShareColors.forest}
                />
                <Text style={styles.uploadTitle}>Choose receipt file</Text>
                <Text style={styles.uploadSubtitle}>PDF, JPEG or PNG</Text>
              </Pressable>
            )}

            {receipt ? (
              <AppButton
                label="Replace Receipt"
                onPress={chooseReceipt}
                style={styles.replaceButton}
                variant="outline"
              />
            ) : null}

            {receiptError ? (
              <Text accessibilityRole="alert" style={styles.receiptError}>
                {receiptError}
              </Text>
            ) : null}
            <Text style={styles.receiptDisclaimer}>
              The receipt is only selected on this device. It is not uploaded or
              verified.
            </Text>
          </AppCard>

          <AppButton
            accessibilityLabel="Submit payment demonstration"
            disabled={isExpired || submittedDemo}
            label={
              isExpired
                ? 'Demo Timer Expired'
                : submittedDemo
                  ? 'Demo Submitted'
                  : 'Submit Payment (Demo)'
            }
            onPress={submitDemoPayment}
            style={styles.submitButton}
            variant="primary"
          />
          {submittedDemo ? (
            <View accessibilityRole="alert" style={styles.submittedNotice}>
              <Ionicons
                name="checkmark-circle-outline"
                size={20}
                color={BulkShareColors.forest}
              />
              <Text style={styles.submittedText}>
                Demo confirmation only. Your receipt was not uploaded or
                verified, no payment was received, and no portions were
                reserved.
              </Text>
            </View>
          ) : null}
        </ScrollView>
      ) : (
        <View style={styles.unavailableContainer}>
          <AppCard style={styles.unavailableCard}>
            <Ionicons
              name="alert-circle-outline"
              size={36}
              color={BulkShareColors.orange}
            />
            <Text style={styles.unavailableTitle}>Order details unavailable</Text>
            <Text style={styles.unavailableText}>
              Return to Food Details and select a valid sample order.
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
  timerCard: {
    padding: Spacing.three,
    borderRadius: Radii.extraLarge,
    backgroundColor: BulkShareColors.forestDark,
  },
  timerTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  timerCaption: {
    color: BulkShareColors.white,
    fontSize: Typography.label,
    fontWeight: Typography.weightMedium,
  },
  demoPill: {
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.one,
    borderRadius: Radii.pill,
    backgroundColor: BulkShareColors.forestLight,
  },
  demoPillText: {
    color: BulkShareColors.white,
    fontSize: Typography.caption,
    fontWeight: Typography.weightBold,
  },
  timerBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: Spacing.two,
  },
  timerValue: {
    color: BulkShareColors.white,
    fontSize: 44,
    lineHeight: 52,
    fontWeight: Typography.weightBold,
    letterSpacing: 2,
  },
  timerStatus: {
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.one,
    borderRadius: Radii.pill,
    backgroundColor: BulkShareColors.forestLight,
    color: BulkShareColors.white,
    fontSize: Typography.caption,
    fontWeight: Typography.weightSemibold,
  },
  timerNote: {
    marginTop: Spacing.two,
    color: '#DDE8DD',
    fontSize: Typography.caption,
    lineHeight: 17,
  },
  expiredNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.two,
    padding: Spacing.two,
    borderRadius: Radii.medium,
    backgroundColor: BulkShareColors.warning,
  },
  expiredText: {
    flex: 1,
    marginLeft: Spacing.two,
    color: BulkShareColors.orangeDark,
    fontSize: Typography.caption,
    lineHeight: 17,
    fontWeight: Typography.weightSemibold,
  },
  orderCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.two,
    borderWidth: 1,
    borderColor: BulkShareColors.forest,
  },
  orderImage: {
    width: 76,
    height: 72,
    borderRadius: Radii.medium,
    backgroundColor: BulkShareColors.sage,
  },
  orderInfo: {
    flex: 1,
    minWidth: 0,
    marginLeft: Spacing.two,
  },
  productName: {
    color: BulkShareColors.text,
    fontSize: Typography.body,
    lineHeight: 21,
    fontWeight: Typography.weightBold,
  },
  orderMeta: {
    marginTop: Spacing.one,
    color: BulkShareColors.muted,
    fontSize: Typography.caption,
    lineHeight: 17,
  },
  transferCard: {
    marginTop: Spacing.two,
    borderWidth: 1,
    borderColor: BulkShareColors.forest,
  },
  amountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: Spacing.two,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: BulkShareColors.border,
  },
  amountLabel: {
    flex: 1,
    color: BulkShareColors.text,
    fontSize: Typography.label,
  },
  amountCopy: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  amountValue: {
    marginRight: Spacing.one,
    color: BulkShareColors.text,
    fontSize: Typography.heading,
    fontWeight: Typography.weightBold,
  },
  demoWarning: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.two,
    marginBottom: Spacing.two,
    padding: Spacing.two,
    borderRadius: Radii.medium,
    backgroundColor: BulkShareColors.warning,
  },
  demoWarningText: {
    flex: 1,
    marginLeft: Spacing.two,
    color: BulkShareColors.orangeDark,
    fontSize: Typography.caption,
    lineHeight: 17,
    fontWeight: Typography.weightSemibold,
  },
  accountRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingVertical: Spacing.one,
  },
  accountLabel: {
    flex: 1,
    color: BulkShareColors.muted,
    fontSize: Typography.caption,
  },
  accountValue: {
    flex: 1.4,
    color: BulkShareColors.text,
    fontSize: Typography.label,
    textAlign: 'right',
    fontWeight: Typography.weightSemibold,
  },
  copyButton: {
    marginTop: Spacing.two,
    borderRadius: Radii.pill,
  },
  escrowNote: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.two,
    paddingHorizontal: Spacing.one,
  },
  escrowText: {
    flex: 1,
    marginLeft: Spacing.two,
    color: BulkShareColors.muted,
    fontSize: Typography.caption,
    lineHeight: 18,
  },
  receiptCard: {
    marginTop: Spacing.two,
  },
  receiptHeading: {
    color: BulkShareColors.forest,
    fontSize: Typography.body,
    fontWeight: Typography.weightBold,
  },
  receiptHint: {
    marginTop: Spacing.one,
    color: BulkShareColors.muted,
    fontSize: Typography.caption,
  },
  uploadArea: {
    minHeight: 110,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Spacing.two,
    padding: Spacing.two,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: BulkShareColors.forest,
    borderRadius: Radii.large,
    backgroundColor: BulkShareColors.sage,
  },
  uploadTitle: {
    marginTop: Spacing.one,
    color: BulkShareColors.forest,
    fontSize: Typography.label,
    fontWeight: Typography.weightBold,
  },
  uploadSubtitle: {
    marginTop: Spacing.half,
    color: BulkShareColors.muted,
    fontSize: Typography.caption,
  },
  selectedReceipt: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.two,
    padding: Spacing.two,
    borderRadius: Radii.medium,
    backgroundColor: BulkShareColors.surfaceMuted,
  },
  receiptPreview: {
    width: 52,
    height: 52,
    borderRadius: Radii.small,
    backgroundColor: BulkShareColors.sage,
  },
  pdfPreview: {
    width: 52,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radii.small,
    backgroundColor: BulkShareColors.sage,
  },
  receiptFileInfo: {
    flex: 1,
    minWidth: 0,
    marginLeft: Spacing.two,
  },
  receiptFileName: {
    color: BulkShareColors.text,
    fontSize: Typography.label,
    fontWeight: Typography.weightSemibold,
  },
  receiptFileMeta: {
    marginTop: Spacing.one,
    color: BulkShareColors.muted,
    fontSize: Typography.caption,
  },
  removeReceipt: {
    marginLeft: Spacing.two,
  },
  replaceButton: {
    marginTop: Spacing.two,
  },
  receiptError: {
    marginTop: Spacing.two,
    color: BulkShareColors.orangeDark,
    fontSize: Typography.caption,
    fontWeight: Typography.weightSemibold,
  },
  receiptDisclaimer: {
    marginTop: Spacing.two,
    color: BulkShareColors.muted,
    fontSize: Typography.caption,
    lineHeight: 17,
  },
  submitButton: {
    marginTop: Spacing.three,
    marginBottom: Spacing.four,
    borderRadius: Radii.medium,
  },
  submittedNotice: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: -Spacing.two,
    marginBottom: Spacing.four,
    padding: Spacing.two,
    borderRadius: Radii.medium,
    backgroundColor: BulkShareColors.sage,
  },
  submittedText: {
    flex: 1,
    marginLeft: Spacing.two,
    color: BulkShareColors.forest,
    fontSize: Typography.caption,
    lineHeight: 18,
    fontWeight: Typography.weightMedium,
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
});
