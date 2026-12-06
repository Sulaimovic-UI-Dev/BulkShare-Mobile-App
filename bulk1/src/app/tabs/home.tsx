import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Image,
  StyleSheet,
  ScrollView,
  Pressable,
} from 'react-native';

import { MaxContentWidth } from '@/constants/theme';

const categories = [
  { name: 'Rice', image: require('../../../assets/images/ricey.png') },
  { name: 'Beans', image: require('../../../assets/images/beans2.png') },
  { name: 'Oil', image: require('../../../assets/images/oil1.png') },
  { name: 'Seasoning', image: require('../../../assets/images/seasoning.png') },
  { name: 'Others', image: require('../../../assets/images/others.png') },
];

const groupBuys = [
  {
    id: 1,
    productKey: 'rice',
    category: 'Rice',
    name: 'Rice (50kg Bag)',
    members: '12 of 20 Members',
    portionsClaimed: 12,
    totalPortions: 20,
    contribution: '₦5,250',
    save: '~15%',
    image: require('../../../assets/images/rice.png'),
  },

  {
    id: 2,
    productKey: 'beans',
    category: 'Beans',
    name: 'Beans (100kg Bag)',
    members: '18 of 25 Members',
    portionsClaimed: 18,
    totalPortions: 25,
    contribution: '₦4,800',
    save: '~12%',
    image: require('../../../assets/images/beans.png'),
  },

  {
    id: 3,
    productKey: 'cooking-oil',
    category: 'Oil',
    name: 'Cooking Oil (25L)',
    members: '10 of 15 Members',
    portionsClaimed: 10,
    totalPortions: 15,
    contribution: '₦3,250',
    save: '~15%',
    image:require('../../../assets/images/cooking oil.png'),

  },
];

export default function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const normalizedQuery = searchQuery.trim().toLocaleLowerCase();
  const visibleGroupBuys = groupBuys.filter((item) => {
    const matchesSearch = item.name.toLocaleLowerCase().includes(normalizedQuery);
    const matchesCategory =
      selectedCategory === null || item.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.logoRow}>
          <Image
           source={require('../../../assets/images/basket3.png')} 
           style={styles.basket}
           resizeMode="contain"
            />
          <View>
            <Text style={styles.logoText}>
              <Text style={styles.bulk}>Bulk</Text>
              <Text style={styles.share}>Share</Text>
            </Text>
            <Text style={styles.tagline}>Foodstuff Group-Buying & Sharing Platform</Text>
          </View>
        </View>
        <View style={styles.location}>
          <Text style={styles.locationText}>📍 Lagos</Text>
        </View>
      </View>

      {/* Banner */}
      <View style={styles.banner}>
        <View style={styles.bannerText}>
          <Text style={styles.bannerTitle}>
            Your food budget goes{'\n'}further <Text style={styles.orange}>together.</Text>
          </Text>
          <Text style={styles.bannerSub}>
            Join group, contribute and buy foodstuffs in bulk at better prices.
          </Text>
        </View>
      </View>

      {/* Search Bar */}
      <View style={styles.searchBar}>
        <TextInput
          accessibilityLabel="Search foodstuff group buys"
          onChangeText={setSearchQuery}
          placeholder="Search for foodstuff or group buy..."
          placeholderTextColor="#888"
          style={styles.searchInput}
          value={searchQuery}
        />
      </View>

      {/* Categories */}
<ScrollView
  horizontal
  contentContainerStyle={styles.categories}
  showsHorizontalScrollIndicator={false}
>
  {categories.map((cat) => (
    <Pressable
      key={cat.name}
      accessibilityRole="button"
      accessibilityLabel={`Filter by ${cat.name}`}
      accessibilityState={{ selected: selectedCategory === cat.name }}
      onPress={() =>
        setSelectedCategory((current) =>
          current === cat.name ? null : cat.name,
        )
      }
      style={[
        styles.categoryItem,
        selectedCategory === cat.name && styles.categoryItemSelected,
      ]}
    >
      <Image 
        source={cat.image} 
        style={{ width: 56, height: 56 }} 
        resizeMode="contain" 
      />
      <Text style={styles.categoryName}>{cat.name}</Text>
    </Pressable>
  ))}
</ScrollView>

      

      {/* Active Group Buys */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Active Group Buys</Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="See all groups"
          onPress={() => router.push('/tabs/groups')}
        >
          <Text style={styles.seeAll}>See all →</Text>
        </Pressable>
      </View>

      <View style={styles.sampleNotice}>
        <Ionicons
          name="information-circle-outline"
          size={17}
          color="#2E7D32"
        />
        <Text style={styles.sampleNoticeText}>
          Demo listings · group details and figures are sample data.
        </Text>
      </View>

      {visibleGroupBuys.length > 0 ? visibleGroupBuys.map((item) => {
        const progressPercent = Math.round(
          (item.portionsClaimed / item.totalPortions) * 100,
        );

        return (
        <View key={item.id} style={styles.card}>
          <Image source={item.image} style={styles.cardImage} />
          <View style={styles.cardContent}>
            <View style={styles.cardTop}>
              <Text style={styles.cardTitle}>{item.name}</Text>
              <View style={styles.saveBadge}>
                <Text style={styles.saveText}>Save {item.save}</Text>
              </View>
            </View>
            <Text style={styles.members}>{item.members}</Text>
            <View
              accessibilityLabel={`${progressPercent}% of portions claimed`}
              style={styles.progressBar}
            >
              <View
                style={[styles.progressFill, { width: `${progressPercent}%` }]}
              />
            </View>
            <Text style={styles.contribution}>Contribution: {item.contribution}</Text>
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Join ${item.name}`}
            onPress={() =>
              router.push({
                pathname: '/product details',
                params: {
                  productName: item.name,
                  description: `Sample bulk-buy group for ${item.name}. Choose portions and review the contribution total.`,
                  pricePerPortion: item.contribution.replace(/[^\d]/g, ''),
                  portionsClaimed: String(item.portionsClaimed),
                  totalPortions: String(item.totalPortions),
                  imageKey: item.productKey,
                },
              })
            }
            style={styles.joinButton}
          >
            <Text style={styles.joinText}>Join</Text>
          </Pressable>
        </View>
        );
      }) : (
        <Text style={styles.emptyMessage}>
          No matching group buys. Try another search or category.
        </Text>
      )}

    {/* Features */}
<View style={styles.features}>
  <Pressable 
    accessibilityRole="button"
    accessibilityLabel="Browse verified sellers"
    style={styles.featureCard} 
    onPress={() => router.push('/verified-sellers')}
  >
    <Ionicons name="shield-checkmark" size={28} color="#2E7D32" />
    <Text style={styles.featureText}>Verified{'\n'}Sellers</Text>
  </Pressable>

  <Pressable 
    accessibilityRole="button"
    accessibilityLabel="Compare live prices"
    style={styles.featureCard} 
    onPress={() => router.push('/live-prices')}
  >
    <Ionicons name="stats-chart" size={28} color="#2E7D32" />
    <Text style={styles.featureText}>Live{'\n'}Prices</Text>
  </Pressable>

  <Pressable 
    accessibilityRole="button"
    accessibilityLabel="View payment tracking"
    style={styles.featureCard} 
    onPress={() => router.push('/payment-tracking')}
  >
    <Ionicons name="card" size={28} color="#2E7D32" />
    <Text style={styles.featureText}>Payment{'\n'}Tracking</Text>
  </Pressable>
</View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F5F0',
  },
  content: {
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    paddingHorizontal: 16,
  },

  bannerText: {
  flex: 1,
},
 basket: {
    width: 50,
    height: 50,
    marginBottom: 5,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 16,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoIcon: {
    width: 40,
    height: 40,
    marginRight: 8,
  },
  logoText: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  bulk: { color: '#2E7D32' },
  share: { color: '#F57C00' },
  tagline: {
    fontSize: 10,
    color: '#666',
  },
  location: {
    borderWidth: 1,
    borderColor: '#2E7D32',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  locationText: {
    color: '#2E7D32',
    fontWeight: '600',
  },
  banner: {
    backgroundColor: '#1B5E20',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  bannerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'white',
    lineHeight: 28,
  },
  orange: { color: '#F57C00' },
  bannerSub: {
    color: '#E0E0E0',
    marginTop: 8,
    fontSize: 14,
  },
  searchBar: {
    backgroundColor: 'white',
    borderRadius: 30,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  searchInput: {
    height: 48,
    fontSize: 15,
  },
  categories: {
  flexDirection: 'row',
  gap: 8,
  paddingHorizontal: 2,
  marginBottom: 20,
},
categoryItem: {
  alignItems: 'center',
  backgroundColor: '#F8F6F3',
  borderRadius: 16,
  paddingVertical: 12,
  paddingHorizontal: 8,
  width: 68,
},
categoryItemSelected: {
  borderWidth: 1,
  borderColor: '#2E7D32',
},
  
  categoryIcon: {
    width: 60,
    height: 60,
    borderRadius: 12,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    marginBottom: 6,
  },
  categoryName: {
  marginTop: 6,
  fontSize: 12,
  color: '#333',
  fontWeight: '500',
},
  emptyMessage: {
    color: '#666',
    fontSize: 14,
    textAlign: 'center',
    marginVertical: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1B5E20',
  },
  sampleNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F5E9',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 9,
    marginBottom: 12,
  },
  sampleNoticeText: {
    flex: 1,
    marginLeft: 8,
    color: '#1B5E20',
    fontSize: 12,
    lineHeight: 16,
  },
  seeAll: {
    color: '#1B5E20',
    fontWeight: '600',
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 12,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardImage: {
    width: 70,
    height: 70,
    borderRadius: 10,
    backgroundColor: '#eee',
    marginRight: 12,
  },
  cardContent: {
    flex: 1,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cardTitle: {
    fontWeight: 'bold',
    fontSize: 15,
  },
  saveBadge: {
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  saveText: {
    color: '#2E7D32',
    fontSize: 12,
    fontWeight: '600',
  },
  members: {
    color: '#666',
    fontSize: 13,
    marginTop: 2,
  },
  progressBar: {
    height: 6,
    backgroundColor: '#E0E0E0',
    borderRadius: 3,
    marginTop: 6,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#2E7D32',
  },
  contribution: {
    fontSize: 13,
    marginTop: 4,
    color: '#333',
  },
  joinButton: {
    backgroundColor: '#F57C00',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    marginLeft: 8,
  },
  joinText: {
    color: 'white',
    fontWeight: '600',
  },

  features: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  marginTop: 24,
  marginBottom: 30,
  gap: 12,
},
featureCard: {
  flex: 1,
  backgroundColor: '#F1F8E9',
  borderRadius: 16,
  paddingVertical: 16,
  alignItems: 'center',
  justifyContent: 'center',
},
featureIcon: {
  marginBottom: 8,
},
featureText: {
  fontSize: 13,
  fontWeight: '600',
  color: '#1B5E20',
  textAlign: 'center',
  lineHeight: 18,
},
})