import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import {
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  type ImageSourcePropType,
} from 'react-native';

import { AppButton } from '@/components/ui/app-button';
import { AppCard } from '@/components/ui/app-card';
import { StatusBadge } from '@/components/ui/status-badge';
import {
  BulkShareColors,
  MaxContentWidth,
  Radii,
  Spacing,
  Typography,
} from '@/constants/theme';

type OrderStatus = 'Claimed';

type OrderSummary = {
  id: string;
  reference: string;
  productName: string;
  portions: number;
  portionDescription: string;
  totalAmount: number;
  orderDate: string;
  status: OrderStatus;
  imageKey: string;
  image: ImageSourcePropType;
};

const sampleOrders: OrderSummary[] = [
  {
    id: 'demo-rice-order',
    reference: 'BS-DEMO-001',
    productName: '50kg Bag of Mama Gold Rice',
    portions: 2,
    portionDescription: '20kg',
    totalAmount: 33000,
    orderDate: '10 Dec 2026',
    status: 'Claimed',
    imageKey: 'mama-gold',
    image: require('../../../assets/images/mama-gold.png'),
  },
];

const formatNaira = (amount: number) => `₦${amount.toLocaleString('en-NG')}`;

export default function OrdersScreen() {
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" />
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.headerIcon}>
            <Ionicons
              name="receipt-outline"
              size={24}
              color={BulkShareColors.white}
            />
          </View>
          <View style={styles.headerCopy}>
            <Text style={styles.title}>Orders</Text>
            <Text style={styles.subtitle}>
              Review your group-buy order details and status.
            </Text>
          </View>
        </View>

        <View style={styles.sampleNotice}>
          <Ionicons
            name="information-circle-outline"
            size={20}
            color={BulkShareColors.forest}
          />
          <Text style={styles.sampleNoticeText}>
            Sample order only. Demo payment submissions do not create or confirm
            orders.
          </Text>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Your orders</Text>
          <Text style={styles.orderCount}>
            {sampleOrders.length}{' '}
            {sampleOrders.length === 1 ? 'sample order' : 'sample orders'}
          </Text>
        </View>

        {sampleOrders.length > 0 ? (
          sampleOrders.map((order) => {
            const isExpanded = expandedOrderId === order.id;

            return (
              <AppCard key={order.id} style={styles.orderCard}>
                <View style={styles.cardTopRow}>
                  <Text style={styles.reference}>
                    Demo ref. {order.reference}
                  </Text>
                  <StatusBadge
                    label={`${order.status} · sample`}
                    tone="success"
                  />
                </View>

                <View style={styles.productRow}>
                  <Image
                    source={order.image}
                    resizeMode="cover"
                    style={styles.productImage}
                  />
                  <View style={styles.productInfo}>
                    <Text style={styles.productName}>{order.productName}</Text>
                    <Text style={styles.portionText}>
                      {order.portions} portions ({order.portionDescription})
                    </Text>
                  </View>
                </View>

                <View style={styles.summaryRow}>
                  <View style={styles.summaryItem}>
                    <Text style={styles.fieldLabel}>Order date</Text>
                    <Text style={styles.fieldValue}>{order.orderDate}</Text>
                  </View>
                  <View style={styles.summaryItem}>
                    <Text style={styles.fieldLabel}>Total amount</Text>
                    <Text style={styles.amount}>
                      {formatNaira(order.totalAmount)}
                    </Text>
                  </View>
                </View>

                {isExpanded ? (
                  <View style={styles.detailPanel}>
                    <Text style={styles.detailHeading}>Order details</Text>
                    <DetailRow label="Reference" value={order.reference} />
                    <DetailRow
                      label="Status"
                      value={`${order.status} (sample data)`}
                    />
                    <DetailRow
                      label="Fulfilment"
                      value="Not available in this sample"
                    />
                    <Text style={styles.detailDisclaimer}>
                      This reference order is for display only. It is not linked
                      to a payment, pickup, or delivery record.
                    </Text>
                    <AppButton
                      accessibilityLabel="View pickup details for sample order"
                      label="View Pickup Details"
                      onPress={() =>
                        router.push({
                          pathname: '/pickup',
                          params: {
                            orderReference: order.reference,
                            productName: order.productName,
                            imageKey: order.imageKey,
                            quantity: String(order.portions),
                            portionDescription: order.portionDescription,
                            totalAmount: String(order.totalAmount),
                            orderDate: order.orderDate,
                            orderStatus: order.status,
                          },
                        })
                      }
                      style={styles.pickupButton}
                      variant="primary"
                    />
                    <AppButton
                      accessibilityLabel="Redeem sample order"
                      label="Redeem Your Order"
                      onPress={() =>
                        router.push({
                          pathname: '/redemption',
                          params: {
                            orderReference: order.reference,
                            productName: order.productName,
                            imageKey: order.imageKey,
                            quantity: String(order.portions),
                            portionDescription: order.portionDescription,
                            totalAmount: String(order.totalAmount),
                            orderDate: order.orderDate,
                            orderStatus: order.status,
                          },
                        })
                      }
                      style={styles.redemptionButton}
                      variant="secondary"
                    />
                    <AppButton
                      accessibilityLabel="View delivery details for sample order"
                      label="View Delivery Details"
                      onPress={() =>
                        router.push({
                          pathname: '/delivery',
                          params: {
                            orderReference: order.reference,
                            productName: order.productName,
                            imageKey: order.imageKey,
                            quantity: String(order.portions),
                            portionDescription: order.portionDescription,
                            totalAmount: String(order.totalAmount),
                            orderDate: order.orderDate,
                            orderStatus: order.status,
                          },
                        })
                      }
                      style={styles.deliveryButton}
                      variant="outline"
                    />
                  </View>
                ) : null}

                <AppButton
                  accessibilityLabel={
                    isExpanded ? 'Hide order details' : 'View order details'
                  }
                  label={isExpanded ? 'Hide Details' : 'View Details'}
                  onPress={() =>
                    setExpandedOrderId(isExpanded ? null : order.id)
                  }
                  style={styles.detailsButton}
                  variant="outline"
                />
              </AppCard>
            );
          })
        ) : (
          <AppCard style={styles.emptyState}>
            <View style={styles.emptyIcon}>
              <Ionicons
                name="file-tray-outline"
                size={32}
                color={BulkShareColors.forest}
              />
            </View>
            <Text style={styles.emptyTitle}>No orders yet</Text>
            <Text style={styles.emptyDescription}>
              Your orders will appear here when order records are connected.
              Demo payments do not create orders.
            </Text>
          </AppCard>
        )}
      </ScrollView>
    </View>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.detailRow}>
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={styles.detailValue}>{value}</Text>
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
    paddingHorizontal: Spacing.three,
    paddingTop: Spacing.three,
    paddingBottom: Spacing.four,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.three,
  },
  headerIcon: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.three,
    borderRadius: Radii.medium,
    backgroundColor: BulkShareColors.forest,
  },
  headerCopy: {
    flex: 1,
  },
  title: {
    color: BulkShareColors.forest,
    fontSize: Typography.title,
    lineHeight: 34,
    fontWeight: Typography.weightBold,
  },
  subtitle: {
    marginTop: Spacing.half,
    color: BulkShareColors.muted,
    fontSize: Typography.label,
    lineHeight: 19,
  },
  sampleNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.three,
    padding: Spacing.two,
    borderRadius: Radii.medium,
    backgroundColor: BulkShareColors.sage,
  },
  sampleNoticeText: {
    flex: 1,
    marginLeft: Spacing.two,
    color: BulkShareColors.forest,
    fontSize: Typography.caption,
    lineHeight: 18,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.two,
  },
  sectionTitle: {
    color: BulkShareColors.forest,
    fontSize: Typography.heading,
    fontWeight: Typography.weightBold,
  },
  orderCount: {
    color: BulkShareColors.muted,
    fontSize: Typography.caption,
  },
  orderCard: {
    marginBottom: Spacing.three,
    borderColor: BulkShareColors.forest,
    shadowColor: '#21352A',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 2,
  },
  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.two,
  },
  reference: {
    flex: 1,
    marginRight: Spacing.two,
    color: BulkShareColors.muted,
    fontSize: Typography.caption,
    fontWeight: Typography.weightMedium,
  },
  productRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  productImage: {
    width: 88,
    height: 84,
    borderRadius: Radii.medium,
    backgroundColor: BulkShareColors.sage,
  },
  productInfo: {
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
  portionText: {
    marginTop: Spacing.one,
    color: BulkShareColors.muted,
    fontSize: Typography.caption,
    lineHeight: 17,
  },
  summaryRow: {
    flexDirection: 'row',
    marginTop: Spacing.three,
    paddingVertical: Spacing.two,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: BulkShareColors.border,
  },
  summaryItem: {
    flex: 1,
  },
  fieldLabel: {
    color: BulkShareColors.muted,
    fontSize: Typography.caption,
  },
  fieldValue: {
    marginTop: Spacing.one,
    color: BulkShareColors.text,
    fontSize: Typography.label,
    fontWeight: Typography.weightSemibold,
  },
  amount: {
    marginTop: Spacing.one,
    color: BulkShareColors.forest,
    fontSize: Typography.body,
    fontWeight: Typography.weightBold,
  },
  detailPanel: {
    marginTop: Spacing.two,
    padding: Spacing.two,
    borderRadius: Radii.medium,
    backgroundColor: BulkShareColors.surfaceMuted,
  },
  detailHeading: {
    marginBottom: Spacing.one,
    color: BulkShareColors.forest,
    fontSize: Typography.label,
    fontWeight: Typography.weightBold,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: Spacing.one,
  },
  detailLabel: {
    color: BulkShareColors.muted,
    fontSize: Typography.caption,
  },
  detailValue: {
    flex: 1,
    marginLeft: Spacing.two,
    color: BulkShareColors.text,
    fontSize: Typography.caption,
    fontWeight: Typography.weightMedium,
    textAlign: 'right',
  },
  detailDisclaimer: {
    marginTop: Spacing.one,
    color: BulkShareColors.muted,
    fontSize: Typography.caption,
    lineHeight: 17,
  },
  pickupButton: {
    marginTop: Spacing.two,
  },
  redemptionButton: {
    marginTop: Spacing.two,
  },
  deliveryButton: {
    marginTop: Spacing.two,
  },
  detailsButton: {
    marginTop: Spacing.two,
  },
  emptyState: {
    alignItems: 'center',
    padding: Spacing.five,
  },
  emptyIcon: {
    width: 64,
    height: 64,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radii.pill,
    backgroundColor: BulkShareColors.sage,
  },
  emptyTitle: {
    marginTop: Spacing.two,
    color: BulkShareColors.forest,
    fontSize: Typography.heading,
    fontWeight: Typography.weightBold,
  },
  emptyDescription: {
    marginTop: Spacing.one,
    color: BulkShareColors.muted,
    fontSize: Typography.label,
    lineHeight: 20,
    textAlign: 'center',
  },
});
