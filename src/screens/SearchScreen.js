import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import data from '../../data/data.json';
import CoffeeCard from '../components/CoffeeCard';

export default function SearchScreen({ navigation }) {
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', ...data.categories.map((c) => c.name)];

  const allCoffees = useMemo(() => {
    let list = [...data.featured, ...data.popular];
    if (selectedCategory !== 'All') {
      list = list.filter((c) => c.name.toLowerCase().includes(selectedCategory.toLowerCase()));
    }
    if (searchText.trim()) {
      const q = searchText.toLowerCase();
      list = list.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q)
      );
    }
    return list;
  }, [searchText, selectedCategory]);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Search</Text>
        <TouchableOpacity style={styles.filterIcon}>
          <Image
            source={{ uri: 'https://img.icons8.com/ios-filled/50/sorting-arrows-horizontal.png' }}
            style={{ width: 22, height: 22, resizeMode: 'contain', tintColor: '#2C1810' }}
          />
        </TouchableOpacity>
      </View>

      {/* Search bar */}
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
          autoFocus={false}
        />
        {searchText.length > 0 && (
          <TouchableOpacity onPress={() => setSearchText('')} style={{ marginRight: 14 }}>
            <Image
              source={{ uri: 'https://img.icons8.com/ios/24/delete--v1.png' }}
              style={{ width: 16, height: 16, resizeMode: 'contain', tintColor: '#A08D7B' }}
            />
          </TouchableOpacity>
        )}
      </View>

      {/* Category pills */}
      <View style={styles.pillsRow}>
        <FlatList
          data={categories}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[
                styles.pill,
                selectedCategory === item && styles.pillActive,
              ]}
              onPress={() => setSelectedCategory(item)}
            >
              <Text
                style={[
                  styles.pillText,
                  selectedCategory === item && styles.pillTextActive,
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>

      {/* Results */}
      {allCoffees.length === 0 ? (
        <View style={styles.emptyState}>
          <Image
            source={{ uri: 'https://img.icons8.com/emoji/96/cup-of-coffee.png' }}
            style={{ width: 80, height: 80, resizeMode: 'contain', marginBottom: 16 }}
          />
          <Text style={styles.emptyTitle}>No coffee found</Text>
          <Text style={styles.emptySub}>Try a different search or category</Text>
        </View>
      ) : (
        <FlatList
          data={allCoffees}
          numColumns={2}
          columnWrapperStyle={styles.rowWrapper}
          showsVerticalScrollIndicator={false}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <CoffeeCard
              item={item}
              onPress={(coffee) => navigation.navigate('Detail', { coffee })}
            />
          )}
          contentContainerStyle={{ paddingBottom: 100 }}
        />
      )}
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
  headerTitle: {
    fontSize: 24,
    fontFamily: 'Poppins-Bold',
    color: '#2C1810',
  },
  filterIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#F0E4D7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchBox: {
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
    marginBottom: 16,
  },
  searchInput: {
    flex: 1,
    height: '100%',
    paddingHorizontal: 12,
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    color: '#2C1810',
  },
  pillsRow: {
    marginBottom: 20,
  },
  pill: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    marginRight: 10,
    shadowColor: '#2C1810',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  pillActive: {
    backgroundColor: '#C67C4E',
  },
  pillText: {
    fontSize: 12,
    fontFamily: 'Poppins-Medium',
    color: '#8D7B6A',
  },
  pillTextActive: {
    color: '#FFFFFF',
  },
  rowWrapper: {
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 80,
  },
  emptyTitle: {
    fontSize: 18,
    fontFamily: 'Poppins-SemiBold',
    color: '#2C1810',
    marginBottom: 6,
  },
  emptySub: {
    fontSize: 13,
    fontFamily: 'Poppins-Regular',
    color: '#A08D7B',
  },
});