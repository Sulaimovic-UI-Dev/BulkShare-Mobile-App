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

import { AppButton } from '@/components/ui/app-button';
import { AppCard } from '@/components/ui/app-card';
import {
  BulkShareColors,
  MaxContentWidth,
  Radii,
  Spacing,
  Typography,
} from '@/constants/theme';

type GroupCategory = 'Rice' | 'Beans' | 'Oil' | 'Seasoning' | 'Others';
type CategoryFilter = 'All' | GroupCategory;

type GroupBuy = {
  id: string;
  name: string;
  category: GroupCategory;
  sellerName?: string;
  pricePerPortion: string;
  portionsClaimed: number;
  totalPortions: number;
  image: ImageSourcePropType;
};

const sampleGroups: GroupBuy[] = [
  {
    id: 'rice',
    name: 'Rice (50kg Bag)',
    category: 'Rice',
    pricePerPortion: '₦5,250',
    portionsClaimed: 12,
    totalPortions: 20,
    image: require('../../../assets/images/rice.png'),
  },
  {
    id: 'beans',
    name: 'Beans (100kg Bag)',
    category: 'Beans',
    pricePerPortion: '₦4,800',
    portionsClaimed: 18,
    totalPortions: 25,
    image: require('../../../assets/images/beans.png'),
  },
  {
    id: 'cooking-oil',
    name: 'Cooking Oil (25L)',
    category: 'Oil',
    pricePerPortion: '₦3,250',
    portionsClaimed: 10,
    totalPortions: 15,
    image: require('../../../assets/images/cooking oil.png'),
  },
];

const categoryFilters: {
  name: CategoryFilter;
  image?: ImageSourcePropType;
}[] = [
  { name: 'All' },
  { name: 'Rice', image: require('../../../assets/images/ricey.png') },
  { name: 'Beans', image: require('../../../assets/images/beans2.png') },
  { name: 'Oil', image: require('../../../assets/images/oil1.png') },
  { name: 'Seasoning', image: require('../../../assets/images/seasoning.png') },
  { name: 'Others', image: require('../../../assets/images/others.png') },
];

export default function GroupsScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>('All');

  const normalizedQuery = searchQuery.trim().toLocaleLowerCase();
  const visibleGroups = sampleGroups.filter((group) => {
    const matchesCategory =
      selectedCategory === 'All' || group.category === selectedCategory;
    const matchesSearch =
      normalizedQuery.length === 0 ||
      group.name.toLocaleLowerCase().includes(normalizedQuery) ||
      group.category.toLocaleLowerCase().includes(normalizedQuery) ||
      group.sellerName?.toLocaleLowerCase().includes(normalizedQuery);

    return matchesCategory && matchesSearch;
  });

  const handleJoinGroup = (group: GroupBuy) => {
    router.push({
      pathname: '/product details',
      params: {
        productName: group.name,
        description: `Sample bulk-buy group for ${group.name}. Choose portions and review the contribution total.`,
        pricePerPortion: group.pricePerPortion.replace(/[^\d]/g, ''),
        portionsClaimed: String(group.portionsClaimed),
        totalPortions: String(group.totalPortions),
        imageKey: group.id,
      },
    });
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <View style={styles.headerIcon}>
          <Ionicons
            name="people-outline"
            size={24}
            color={BulkShareColors.white}
          />
        </View>
        <View style={styles.headerCopy}>
          <Text style={styles.title}>Groups</Text>
          <Text style={styles.subtitle}>
            Join others to share bulk orders at better prices.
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
          Sample groups only. Joining won’t reserve portions or process
          payments.
        </Text>
      </View>

      <View style={styles.searchBar}>
        <Ionicons
          name="search-outline"
          size={20}
          color={BulkShareColors.muted}
        />
        <TextInput
          accessibilityLabel="Search foodstuff groups"
          onChangeText={setSearchQuery}
          placeholder="Search foodstuff groups"
          placeholderTextColor={BulkShareColors.muted}
          returnKeyType="search"
          style={styles.searchInput}
          value={searchQuery}
        />
        {searchQuery.length > 0 ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Clear search"
            onPress={() => setSearchQuery('')}
            hitSlop={8}
          >
            <Ionicons
              name="close-circle"
              size={20}
              color={BulkShareColors.muted}
            />
          </Pressable>
        ) : null}
      </View>

      <Text style={styles.sectionTitle}>Browse categories</Text>
      <ScrollView
        horizontal
        contentContainerStyle={styles.categoryList}
        showsHorizontalScrollIndicator={false}
      >
        {categoryFilters.map((category) => {
          const isSelected = selectedCategory === category.name;

          return (
            <Pressable
              key={category.name}
              accessibilityRole="button"
              accessibilityState={{ selected: isSelected }}
              onPress={() => setSelectedCategory(category.name)}
              style={[
                styles.categoryItem,
                isSelected && styles.categoryItemSelected,
              ]}
            >
              {category.image ? (
                <Image
                  source={category.image}
                  style={styles.categoryImage}
                  resizeMode="contain"
                />
              ) : (
                <Ionicons
                  name="grid-outline"
                  size={28}
                  color={
                    isSelected ? BulkShareColors.white : BulkShareColors.forest
                  }
                />
              )}
              <Text
                style={[
                  styles.categoryName,
                  isSelected && styles.categoryNameSelected,
                ]}
              >
                {category.name}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <View style={styles.listHeader}>
        <Text style={styles.sectionTitle}>Available groups</Text>
        <Text style={styles.resultCount}>
          {visibleGroups.length} {visibleGroups.length === 1 ? 'group' : 'groups'}
        </Text>
      </View>

      {visibleGroups.length > 0 ? (
        visibleGroups.map((group) => {
          const remainingPortions =
            group.totalPortions - group.portionsClaimed;
          const progressPercent = Math.round(
            (group.portionsClaimed / group.totalPortions) * 100,
          );

          return (
            <AppCard key={group.id} style={styles.groupCard}>
              <View style={styles.cardMain}>
                <Image
                  source={group.image}
                  style={styles.productImage}
                  resizeMode="cover"
                />
                <View style={styles.productInfo}>
                  <Text style={styles.productName}>{group.name}</Text>
                  {group.sellerName ? (
                    <Text style={styles.sellerName}>
                      {group.sellerName}
                    </Text>
                  ) : null}
                  <Text style={styles.price}>
                    {group.pricePerPortion}
                    <Text style={styles.priceUnit}> / portion</Text>
                  </Text>
                </View>
              </View>

              <View style={styles.portionSummary}>
                <Text style={styles.portionCount}>
                  {group.portionsClaimed} of {group.totalPortions} portions
                  claimed
                </Text>
                <Text style={styles.remainingCount}>
                  {remainingPortions} left
                </Text>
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
              <Text style={styles.progressLabel}>
                {progressPercent}% filled
              </Text>

              <AppButton
                accessibilityLabel={`Join ${group.name} group`}
                label="Join Group"
                onPress={() => handleJoinGroup(group)}
                style={styles.joinButton}
                variant="primary"
              />
            </AppCard>
          );
        })
      ) : (
        <View style={styles.emptyState}>
          <Ionicons
            name="search-outline"
            size={30}
            color={BulkShareColors.forest}
          />
          <Text style={styles.emptyTitle}>No groups found</Text>
          <Text style={styles.emptyText}>
            Try a different search or choose another category.
          </Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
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
    borderRadius: Radii.medium,
    backgroundColor: BulkShareColors.forest,
    marginRight: Spacing.three,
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
    color: BulkShareColors.muted,
    fontSize: Typography.label,
    lineHeight: 19,
    marginTop: Spacing.half,
  },
  sampleNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.two,
    borderRadius: Radii.medium,
    backgroundColor: BulkShareColors.sage,
    marginBottom: Spacing.three,
  },
  sampleNoticeText: {
    flex: 1,
    marginLeft: Spacing.two,
    color: BulkShareColors.forest,
    fontSize: Typography.caption,
    lineHeight: 17,
  },
  searchBar: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.three,
    borderRadius: Radii.pill,
    borderWidth: 1,
    borderColor: BulkShareColors.border,
    backgroundColor: BulkShareColors.surface,
    marginBottom: Spacing.three,
  },
  searchInput: {
    flex: 1,
    minWidth: 0,
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.two,
    color: BulkShareColors.text,
    fontSize: Typography.body,
  },
  sectionTitle: {
    color: BulkShareColors.forest,
    fontSize: Typography.heading,
    fontWeight: Typography.weightBold,
  },
  categoryList: {
    paddingTop: Spacing.two,
    paddingBottom: Spacing.three,
    paddingRight: Spacing.two,
  },
  categoryItem: {
    width: 70,
    minHeight: 74,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.one,
    paddingHorizontal: Spacing.one,
    marginRight: Spacing.two,
    borderWidth: 1,
    borderColor: BulkShareColors.border,
    borderRadius: Radii.medium,
    backgroundColor: BulkShareColors.surface,
  },
  categoryItemSelected: {
    borderColor: BulkShareColors.forest,
    backgroundColor: BulkShareColors.forest,
  },
  categoryImage: {
    width: 36,
    height: 36,
    marginBottom: Spacing.half,
  },
  categoryName: {
    color: BulkShareColors.text,
    fontSize: Typography.caption,
    fontWeight: Typography.weightMedium,
  },
  categoryNameSelected: {
    color: BulkShareColors.white,
  },
  listHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.two,
  },
  resultCount: {
    color: BulkShareColors.muted,
    fontSize: Typography.caption,
  },
  groupCard: {
    padding: Spacing.three,
    marginBottom: Spacing.three,
    shadowColor: '#21352A',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 2,
  },
  cardMain: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  productImage: {
    width: 84,
    height: 84,
    marginRight: Spacing.three,
    borderRadius: Radii.medium,
    backgroundColor: BulkShareColors.surfaceMuted,
  },
  productInfo: {
    flex: 1,
    minWidth: 0,
  },
  productName: {
    color: BulkShareColors.text,
    fontSize: Typography.body,
    lineHeight: 21,
    fontWeight: Typography.weightBold,
  },
  sellerName: {
    color: BulkShareColors.muted,
    fontSize: Typography.caption,
    marginTop: Spacing.half,
  },
  price: {
    color: BulkShareColors.forest,
    fontSize: Typography.body,
    fontWeight: Typography.weightBold,
    marginTop: Spacing.one,
  },
  priceUnit: {
    color: BulkShareColors.muted,
    fontSize: Typography.caption,
    fontWeight: Typography.weightRegular,
  },
  portionSummary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Spacing.three,
    marginBottom: Spacing.two,
  },
  portionCount: {
    flex: 1,
    color: BulkShareColors.text,
    fontSize: Typography.caption,
    fontWeight: Typography.weightMedium,
  },
  remainingCount: {
    color: BulkShareColors.forest,
    fontSize: Typography.caption,
    fontWeight: Typography.weightSemibold,
    marginLeft: Spacing.two,
  },
  progressTrack: {
    height: 7,
    overflow: 'hidden',
    borderRadius: Radii.pill,
    backgroundColor: BulkShareColors.border,
  },
  progressFill: {
    height: '100%',
    borderRadius: Radii.pill,
    backgroundColor: BulkShareColors.forest,
  },
  progressLabel: {
    color: BulkShareColors.muted,
    fontSize: Typography.caption,
    textAlign: 'right',
    marginTop: Spacing.one,
  },
  joinButton: {
    minHeight: 44,
    borderRadius: Radii.medium,
    marginTop: Spacing.two,
  },
  emptyState: {
    alignItems: 'center',
    padding: Spacing.five,
    borderRadius: Radii.large,
    backgroundColor: BulkShareColors.surface,
  },
  emptyTitle: {
    color: BulkShareColors.forest,
    fontSize: Typography.heading,
    fontWeight: Typography.weightBold,
    marginTop: Spacing.two,
  },
  emptyText: {
    color: BulkShareColors.muted,
    fontSize: Typography.label,
    textAlign: 'center',
    lineHeight: 20,
    marginTop: Spacing.one,
  },
});
