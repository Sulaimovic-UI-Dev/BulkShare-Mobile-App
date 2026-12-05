import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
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

type SellerCategory =
  | 'Rice & Grains'
  | 'Beans & Pulses'
  | 'Cooking Oils'
  | 'Seasonings';

type SellerFilter = 'All' | SellerCategory;

type DemoSeller = {
  id: string;
  name: string;
  description: string;
  categories: SellerCategory[];
  location: string;
};

const categoryFilters: SellerFilter[] = [
  'All',
  'Rice & Grains',
  'Beans & Pulses',
  'Cooking Oils',
  'Seasonings',
];

const demoSellers: DemoSeller[] = [
  {
    id: 'green-market-demo',
    name: 'Green Market Pantry (Demo)',
    description:
      'Fictional supplier profile included to demonstrate the seller directory.',
    categories: ['Rice & Grains', 'Beans & Pulses'],
    location: 'Sample location · Ikeja, Lagos',
  },
  {
    id: 'harvest-basket-demo',
    name: 'Harvest Basket Foods (Demo)',
    description:
      'Sample foodstuff business listing. No real seller verification is connected.',
    categories: ['Cooking Oils', 'Seasonings'],
    location: 'Sample location · Ibadan, Oyo State',
  },
  {
    id: 'everyday-staples-demo',
    name: 'Everyday Staples Collective (Demo)',
    description:
      'Fictional group-buy supplier shown for interface demonstration only.',
    categories: ['Rice & Grains', 'Beans & Pulses', 'Seasonings'],
    location: 'Sample location · Enugu, Enugu State',
  },
];

export default function VerifiedSellersScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] =
    useState<SellerFilter>('All');
  const [selectedSellerName, setSelectedSellerName] = useState<string | null>(
    null,
  );

  const normalizedQuery = searchQuery.trim().toLocaleLowerCase();
  const filteredSellers = demoSellers.filter((seller) => {
    const matchesName = seller.name.toLocaleLowerCase().includes(normalizedQuery);
    const matchesCategory =
      selectedCategory === 'All' ||
      seller.categories.includes(selectedCategory);

    return matchesName && matchesCategory;
  });

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" />
      <ScreenHeader
        title="Verified Sellers"
        onBack={() => router.back()}
      />
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.subtitle}>
          Browse sample foodstuff sellers and the categories they would supply.
        </Text>

        <View style={styles.demoNotice}>
          <Ionicons
            name="information-circle-outline"
            size={20}
            color={BulkShareColors.forest}
          />
          <Text style={styles.demoNoticeText}>
            All sellers and “DEMO VERIFIED” badges below are fictional sample
            content. No business has been verified by BulkShare.
          </Text>
        </View>

        <View style={styles.searchContainer}>
          <Ionicons
            name="search-outline"
            size={20}
            color={BulkShareColors.muted}
          />
          <TextInput
            accessibilityLabel="Search sellers by name"
            autoCapitalize="none"
            autoCorrect={false}
            onChangeText={setSearchQuery}
            placeholder="Search sellers by name"
            placeholderTextColor={BulkShareColors.muted}
            style={styles.searchInput}
            value={searchQuery}
          />
          {searchQuery.length > 0 ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Clear seller search"
              onPress={() => setSearchQuery('')}
              style={styles.clearButton}
            >
              <Text style={styles.clearButtonText}>Clear</Text>
            </Pressable>
          ) : null}
        </View>

        <View style={styles.filters}>
          {categoryFilters.map((category) => {
            const isSelected = selectedCategory === category;

            return (
              <Pressable
                key={category}
                accessibilityRole="button"
                accessibilityState={{ selected: isSelected }}
                onPress={() => setSelectedCategory(category)}
                style={[
                  styles.filterChip,
                  isSelected && styles.filterChipSelected,
                ]}
              >
                <Text
                  style={[
                    styles.filterChipText,
                    isSelected && styles.filterChipTextSelected,
                  ]}
                >
                  {category}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.resultsHeader}>
          <Text style={styles.sectionTitle}>Seller directory</Text>
          <Text style={styles.resultCount}>
            {filteredSellers.length}{' '}
            {filteredSellers.length === 1 ? 'sample seller' : 'sample sellers'}
          </Text>
        </View>

        {filteredSellers.length > 0 ? (
          filteredSellers.map((seller) => (
            <AppCard key={seller.id} style={styles.sellerCard}>
              <View style={styles.sellerHeader}>
                <View style={styles.sellerPlaceholder}>
                  <Ionicons
                    name="storefront-outline"
                    size={30}
                    color={BulkShareColors.forest}
                  />
                </View>
                <View style={styles.sellerIdentity}>
                  <Text style={styles.sellerName}>{seller.name}</Text>
                  <StatusBadge
                    label="DEMO VERIFIED"
                    tone="success"
                    style={styles.verifiedBadge}
                  />
                </View>
              </View>

              <Text style={styles.sellerDescription}>
                {seller.description}
              </Text>

              <Text style={styles.detailLabel}>Food categories</Text>
              <View style={styles.sellerCategories}>
                {seller.categories.map((category) => (
                  <View key={category} style={styles.categoryTag}>
                    <Text style={styles.categoryTagText}>{category}</Text>
                  </View>
                ))}
              </View>

              <View style={styles.locationRow}>
                <Ionicons
                  name="location-outline"
                  size={17}
                  color={BulkShareColors.forest}
                />
                <Text style={styles.locationText}>{seller.location}</Text>
              </View>

              <AppButton
                accessibilityLabel={`View products for ${seller.name}`}
                label="View Products"
                onPress={() => setSelectedSellerName(seller.name)}
                style={styles.productsButton}
                variant="outline"
              />
            </AppCard>
          ))
        ) : (
          <AppCard style={styles.emptyState}>
            <View style={styles.emptyIcon}>
              <Ionicons
                name="search-outline"
                size={30}
                color={BulkShareColors.forest}
              />
            </View>
            <Text style={styles.emptyTitle}>No sellers found</Text>
            <Text style={styles.emptyDescription}>
              Try another name or choose a different category filter.
            </Text>
            <AppButton
              label="Clear filters"
              onPress={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              style={styles.clearFiltersButton}
              variant="secondary"
            />
          </AppCard>
        )}
      </ScrollView>

      <Modal
        animationType="fade"
        transparent
        visible={selectedSellerName !== null}
        onRequestClose={() => setSelectedSellerName(null)}
      >
        <View style={styles.modalBackdrop}>
          <AppCard style={styles.noticeDialog}>
            <View style={styles.noticeIcon}>
              <Ionicons
                name="storefront-outline"
                size={26}
                color={BulkShareColors.forest}
              />
            </View>
            <Text style={styles.noticeTitle}>Products unavailable</Text>
            <Text style={styles.noticeMessage}>
              {selectedSellerName} is a fictional demo listing. Seller-specific
              products are not connected in this app.
            </Text>
            <AppButton
              label="Close"
              onPress={() => setSelectedSellerName(null)}
              style={styles.noticeCloseButton}
              variant="secondary"
            />
          </AppCard>
        </View>
      </Modal>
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
    paddingTop: Spacing.two,
    paddingBottom: Spacing.four,
  },
  subtitle: {
    marginBottom: Spacing.three,
    color: BulkShareColors.muted,
    fontSize: Typography.label,
    lineHeight: 20,
  },
  demoNotice: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: Spacing.three,
    padding: Spacing.two,
    borderRadius: Radii.medium,
    backgroundColor: BulkShareColors.sage,
  },
  demoNoticeText: {
    flex: 1,
    marginLeft: Spacing.two,
    color: BulkShareColors.forest,
    fontSize: Typography.caption,
    lineHeight: 18,
  },
  searchContainer: {
    minHeight: 50,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.two,
    borderWidth: 1,
    borderColor: BulkShareColors.border,
    borderRadius: Radii.medium,
    backgroundColor: BulkShareColors.surface,
  },
  searchInput: {
    flex: 1,
    minWidth: 0,
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.two,
    color: BulkShareColors.text,
    fontSize: Typography.label,
  },
  clearButton: {
    minHeight: 36,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.two,
    borderWidth: 1,
    borderColor: BulkShareColors.forest,
    borderRadius: Radii.pill,
  },
  clearButtonText: {
    color: BulkShareColors.forest,
    fontSize: Typography.caption,
    fontWeight: Typography.weightSemibold,
  },
  filters: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: Spacing.two,
    marginBottom: Spacing.three,
    gap: Spacing.one,
  },
  filterChip: {
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.one + 2,
    borderWidth: 1,
    borderColor: BulkShareColors.forest,
    borderRadius: Radii.pill,
    backgroundColor: BulkShareColors.surface,
  },
  filterChipSelected: {
    borderColor: BulkShareColors.forest,
    backgroundColor: BulkShareColors.forest,
  },
  filterChipText: {
    color: BulkShareColors.forest,
    fontSize: Typography.caption,
  },
  filterChipTextSelected: {
    color: BulkShareColors.white,
    fontWeight: Typography.weightSemibold,
  },
  resultsHeader: {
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
  resultCount: {
    color: BulkShareColors.muted,
    fontSize: Typography.caption,
  },
  sellerCard: {
    marginBottom: Spacing.three,
  },
  sellerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sellerPlaceholder: {
    width: 62,
    height: 62,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.two,
    borderRadius: Radii.medium,
    backgroundColor: BulkShareColors.sage,
  },
  sellerIdentity: {
    flex: 1,
    minWidth: 0,
    alignItems: 'flex-start',
  },
  sellerName: {
    marginBottom: Spacing.one,
    color: BulkShareColors.text,
    fontSize: Typography.body,
    lineHeight: 21,
    fontWeight: Typography.weightBold,
  },
  verifiedBadge: {
    alignSelf: 'flex-start',
  },
  sellerDescription: {
    marginTop: Spacing.two,
    color: BulkShareColors.muted,
    fontSize: Typography.label,
    lineHeight: 20,
  },
  detailLabel: {
    marginTop: Spacing.two,
    marginBottom: Spacing.one,
    color: BulkShareColors.text,
    fontSize: Typography.caption,
    fontWeight: Typography.weightSemibold,
  },
  sellerCategories: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.one,
  },
  categoryTag: {
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.one,
    borderRadius: Radii.pill,
    backgroundColor: BulkShareColors.surfaceMuted,
  },
  categoryTagText: {
    color: BulkShareColors.forest,
    fontSize: Typography.caption,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.two,
  },
  locationText: {
    flex: 1,
    marginLeft: Spacing.one,
    color: BulkShareColors.muted,
    fontSize: Typography.caption,
  },
  productsButton: {
    marginTop: Spacing.three,
  },
  emptyState: {
    alignItems: 'center',
    padding: Spacing.four,
  },
  emptyIcon: {
    width: 58,
    height: 58,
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
  clearFiltersButton: {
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
  noticeDialog: {
    width: '100%',
    maxWidth: 420,
    alignItems: 'center',
    padding: Spacing.four,
  },
  noticeIcon: {
    width: 52,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radii.pill,
    backgroundColor: BulkShareColors.sage,
  },
  noticeTitle: {
    marginTop: Spacing.two,
    color: BulkShareColors.forest,
    fontSize: Typography.heading,
    fontWeight: Typography.weightBold,
  },
  noticeMessage: {
    marginTop: Spacing.one,
    color: BulkShareColors.muted,
    fontSize: Typography.label,
    lineHeight: 20,
    textAlign: 'center',
  },
  noticeCloseButton: {
    width: '100%',
    marginTop: Spacing.three,
  },
});
