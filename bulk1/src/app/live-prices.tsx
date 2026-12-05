import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
  type ImageSourcePropType,
} from 'react-native';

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

type ProductCategory = 'Rice' | 'Beans' | 'Oil';
type CategoryFilter = 'All' | ProductCategory;

type SampleMarketPrice = {
  id: string;
  location: string;
  price: number;
};

type SampleProduct = {
  id: string;
  name: string;
  category: ProductCategory;
  unit: string;
  image: ImageSourcePropType;
  marketPrices: SampleMarketPrice[];
};

const SAMPLE_UPDATED_AT = '5 Dec 2026 · demo data';

const categoryFilters: CategoryFilter[] = ['All', 'Rice', 'Beans', 'Oil'];

const sampleProducts: SampleProduct[] = [
  {
    id: 'rice',
    name: 'Rice (50kg Bag)',
    category: 'Rice',
    unit: '50kg bag',
    image: require('../../assets/images/rice.png'),
    marketPrices: [
      { id: 'rice-lagos', location: 'Sample market · Lagos', price: 82500 },
      { id: 'rice-kano', location: 'Sample market · Kano', price: 79800 },
    ],
  },
  {
    id: 'beans',
    name: 'Beans (100kg Bag)',
    category: 'Beans',
    unit: '100kg bag',
    image: require('../../assets/images/beans.png'),
    marketPrices: [
      { id: 'beans-lagos', location: 'Sample market · Lagos', price: 156000 },
      { id: 'beans-kano', location: 'Sample market · Kano', price: 151500 },
    ],
  },
  {
    id: 'cooking-oil',
    name: 'Cooking Oil (25L)',
    category: 'Oil',
    unit: '25 litre container',
    image: require('../../assets/images/cooking oil.png'),
    marketPrices: [
      { id: 'oil-lagos', location: 'Sample market · Lagos', price: 64500 },
      { id: 'oil-kano', location: 'Sample market · Kano', price: 61800 },
    ],
  },
];

const formatNaira = (price: number) => `₦${price.toLocaleString('en-NG')}`;

export default function LivePricesScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>('All');

  const normalizedQuery = searchQuery.trim().toLocaleLowerCase();
  const visibleProducts = sampleProducts.filter((product) => {
    const matchesSearch =
      product.name.toLocaleLowerCase().includes(normalizedQuery) ||
      product.category.toLocaleLowerCase().includes(normalizedQuery);
    const matchesCategory =
      selectedCategory === 'All' || product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" />
      <ScreenHeader title="Live Prices" onBack={() => router.back()} />

      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.subtitle}>
          Compare sample prices for common foodstuff across demo markets.
        </Text>

        <View style={styles.demoNotice}>
          <Ionicons
            name="warning-outline"
            size={21}
            color={BulkShareColors.orangeDark}
          />
          <View style={styles.noticeCopy}>
            <Text style={styles.noticeTitle}>SAMPLE / DEMO PRICES ONLY</Text>
            <Text style={styles.noticeText}>
              These fictional prices are not live market prices, quotes, or
              offers. They are not fetched from a market source.
            </Text>
          </View>
        </View>

        <View style={styles.searchBar}>
          <Ionicons
            name="search-outline"
            size={20}
            color={BulkShareColors.muted}
          />
          <TextInput
            accessibilityLabel="Search foodstuff prices"
            autoCapitalize="none"
            autoCorrect={false}
            onChangeText={setSearchQuery}
            placeholder="Search foodstuff"
            placeholderTextColor={BulkShareColors.muted}
            returnKeyType="search"
            style={styles.searchInput}
            value={searchQuery}
          />
          {searchQuery.length > 0 ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Clear price search"
              onPress={() => setSearchQuery('')}
              style={styles.clearButton}
            >
              <Ionicons
                name="close-circle"
                size={21}
                color={BulkShareColors.muted}
              />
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

        <View style={styles.resultsHeading}>
          <View>
            <Text style={styles.sectionTitle}>Price comparison</Text>
            <Text style={styles.sectionSubtitle}>
              Sample market listings · lowest demo price highlighted
            </Text>
          </View>
          <Text style={styles.resultCount}>
            {visibleProducts.length}{' '}
            {visibleProducts.length === 1 ? 'product' : 'products'}
          </Text>
        </View>

        {visibleProducts.length > 0 ? (
          visibleProducts.map((product) => {
            const lowestPrice = Math.min(
              ...product.marketPrices.map((marketPrice) => marketPrice.price),
            );

            return (
              <AppCard key={product.id} style={styles.productCard}>
                <View style={styles.productHeader}>
                  <Image
                    accessibilityLabel={`${product.name} sample product image`}
                    source={product.image}
                    resizeMode="contain"
                    style={styles.productImage}
                  />
                  <View style={styles.productDetails}>
                    <Text style={styles.productName}>{product.name}</Text>
                    <View style={styles.productMeta}>
                      <StatusBadge label={product.category} tone="neutral" />
                      <Text style={styles.unitText}>Unit: {product.unit}</Text>
                    </View>
                  </View>
                </View>

                <View style={styles.marketPrices}>
                  {product.marketPrices.map((marketPrice) => {
                    const isLowest = marketPrice.price === lowestPrice;

                    return (
                      <View
                        key={marketPrice.id}
                        style={[
                          styles.marketRow,
                          isLowest && styles.lowestMarketRow,
                        ]}
                      >
                        <View style={styles.marketInfo}>
                          <Text style={styles.marketLocation}>
                            {marketPrice.location}
                          </Text>
                          <Text style={styles.updatedAt}>
                            Sample updated: {SAMPLE_UPDATED_AT}
                          </Text>
                        </View>
                        <View style={styles.priceInfo}>
                          {isLowest ? (
                            <Text style={styles.lowestLabel}>
                              Lowest demo price
                            </Text>
                          ) : null}
                          <Text
                            style={[
                              styles.price,
                              isLowest && styles.lowestPrice,
                            ]}
                          >
                            {formatNaira(marketPrice.price)}
                          </Text>
                        </View>
                      </View>
                    );
                  })}
                </View>
              </AppCard>
            );
          })
        ) : (
          <AppCard style={styles.emptyState}>
            <View style={styles.emptyIcon}>
              <Ionicons
                name="search-outline"
                size={30}
                color={BulkShareColors.forest}
              />
            </View>
            <Text style={styles.emptyTitle}>No prices found</Text>
            <Text style={styles.emptyDescription}>
              Try a different product name or category.
            </Text>
            <Pressable
              accessibilityRole="button"
              onPress={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              style={styles.clearFiltersButton}
            >
              <Text style={styles.clearFiltersText}>Clear filters</Text>
            </Pressable>
          </AppCard>
        )}
      </ScrollView>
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
    borderWidth: 1,
    borderColor: BulkShareColors.orange,
    borderRadius: Radii.medium,
    backgroundColor: BulkShareColors.warning,
  },
  noticeCopy: {
    flex: 1,
    marginLeft: Spacing.two,
  },
  noticeTitle: {
    color: BulkShareColors.orangeDark,
    fontSize: Typography.label,
    fontWeight: Typography.weightBold,
  },
  noticeText: {
    marginTop: Spacing.one,
    color: BulkShareColors.text,
    fontSize: Typography.caption,
    lineHeight: 18,
  },
  searchBar: {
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
    padding: Spacing.one,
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
  resultsHeading: {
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
  sectionSubtitle: {
    marginTop: Spacing.half,
    color: BulkShareColors.muted,
    fontSize: Typography.caption,
    lineHeight: 17,
  },
  resultCount: {
    marginLeft: Spacing.two,
    color: BulkShareColors.muted,
    fontSize: Typography.caption,
  },
  productCard: {
    marginBottom: Spacing.three,
  },
  productHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  productImage: {
    width: 76,
    height: 76,
    marginRight: Spacing.two,
    borderRadius: Radii.medium,
    backgroundColor: BulkShareColors.sage,
  },
  productDetails: {
    flex: 1,
    minWidth: 0,
  },
  productName: {
    color: BulkShareColors.text,
    fontSize: Typography.body,
    lineHeight: 21,
    fontWeight: Typography.weightBold,
  },
  productMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginTop: Spacing.one,
    gap: Spacing.two,
  },
  unitText: {
    color: BulkShareColors.muted,
    fontSize: Typography.caption,
  },
  marketPrices: {
    marginTop: Spacing.two,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderColor: BulkShareColors.border,
  },
  marketRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: Spacing.two,
    padding: Spacing.two,
    borderRadius: Radii.medium,
  },
  lowestMarketRow: {
    backgroundColor: BulkShareColors.sage,
  },
  marketInfo: {
    flex: 1,
    minWidth: 0,
    marginRight: Spacing.two,
  },
  marketLocation: {
    color: BulkShareColors.text,
    fontSize: Typography.label,
    fontWeight: Typography.weightSemibold,
  },
  updatedAt: {
    marginTop: Spacing.one,
    color: BulkShareColors.muted,
    fontSize: Typography.caption,
    lineHeight: 16,
  },
  priceInfo: {
    alignItems: 'flex-end',
  },
  lowestLabel: {
    marginBottom: Spacing.one,
    color: BulkShareColors.forest,
    fontSize: Typography.caption,
    fontWeight: Typography.weightSemibold,
  },
  price: {
    color: BulkShareColors.text,
    fontSize: Typography.body,
    fontWeight: Typography.weightBold,
  },
  lowestPrice: {
    color: BulkShareColors.forest,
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
    marginTop: Spacing.three,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    borderRadius: Radii.pill,
    backgroundColor: BulkShareColors.forest,
  },
  clearFiltersText: {
    color: BulkShareColors.white,
    fontSize: Typography.label,
    fontWeight: Typography.weightSemibold,
  },
});