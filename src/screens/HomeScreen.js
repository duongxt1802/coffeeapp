import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  FlatList,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import data from '../../data/data.json';
import CategoryCard from '../components/CategoryCard';
import PromoBanner from '../components/PromoBanner';
import CoffeeCard from '../components/CoffeeCard';

export default function HomeScreen({ navigation }) {
  const [activeCategory, setActiveCategory] = useState(0);
  const [searchText, setSearchText] = useState('');

  const allCoffees = [...data.featured, ...data.popular];

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} bounces={true}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Welcome back,</Text>
            <Text style={styles.userName}>Alex Johnson</Text>
          </View>
          <TouchableOpacity style={styles.avatar}>
            <Image
              source={{ uri: 'https://img.icons8.com/fluency/48/user-male-circle--v1.png' }}
              style={{ width: 44, height: 44, resizeMode: 'contain' }}
            />
          </TouchableOpacity>
        </View>

        {/* Search bar */}
        <View style={styles.searchRow}>
          <View style={styles.searchBox}>
            <Image
              source={{ uri: 'https://img.icons8.com/ios/24/search--v1.png' }}
              style={{ width: 18, height: 18, resizeMode: 'contain', marginLeft: 14 }}
            />
            <TextInput
              style={styles.searchInput}
              placeholder="Find your coffee..."
              placeholderTextColor="#A08D7B"
              value={searchText}
              onChangeText={setSearchText}
            />
          </View>
          <TouchableOpacity style={styles.filterBtn}>
            <Image
              source={{ uri: 'https://img.icons8.com/ios-filled/50/sorting-arrows-horizontal.png' }}
              style={{ width: 20, height: 20, resizeMode: 'contain', tintColor: '#FFFFFF' }}
            />
          </TouchableOpacity>
        </View>

        {/* Promo Banner */}
        <View style={styles.promoSection}>
          <PromoBanner promo={data.promos[0]} />
        </View>

        {/* Categories */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <TouchableOpacity>
            <Text style={styles.seeAllText}>See all</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.categoriesRow}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {data.categories.map((cat, i) => (
              <TouchableOpacity
                key={cat.id}
                onPress={() => setActiveCategory(i)}
              >
                <CategoryCard item={cat} isActive={i === activeCategory} />
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Featured */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Featured</Text>
          <TouchableOpacity onPress={() => navigation.navigate('SearchTab')}>
            <Text style={styles.seeAllText}>See all</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.featuredRow}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {data.featured.slice(0, 4).map((item) => (
              <CoffeeCard
                key={item.id}
                item={item}
                onPress={(coffee) => navigation.navigate('Detail', { coffee })}
              />
            ))}
          </ScrollView>
        </View>

        {/* Popular */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Popular Now</Text>
          <TouchableOpacity onPress={() => navigation.navigate('SearchTab')}>
            <Text style={styles.seeAllText}>See all</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.popularRow}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {data.popular.map((item) => (
              <CoffeeCard
                key={item.id}
                item={item}
                onPress={(coffee) => navigation.navigate('Detail', { coffee })}
              />
            ))}
          </ScrollView>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FDF6EE',
    paddingHorizontal: 24,
    paddingTop: 50,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  greeting: {
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    color: '#8D7B6A',
  },
  userName: {
    fontSize: 22,
    fontFamily: 'Poppins-Bold',
    color: '#2C1810',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: '#F0E4D7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    height: 52,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    shadowColor: '#2C1810',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  searchInput: {
    flex: 1,
    height: '100%',
    paddingHorizontal: 12,
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    color: '#2C1810',
  },
  filterBtn: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: '#C67C4E',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 12,
    shadowColor: '#C67C4E',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  promoSection: {
    marginBottom: 28,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'Poppins-SemiBold',
    color: '#2C1810',
  },
  seeAllText: {
    fontSize: 13,
    fontFamily: 'Poppins-Medium',
    color: '#C67C4E',
  },
  categoriesRow: {
    marginBottom: 28,
  },
  featuredRow: {
    marginBottom: 28,
  },
  popularRow: {
    marginBottom: 20,
  },
});