import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';

// Dữ liệu mẫu cho đơn hàng
const sampleOrders = [
  {
    id: 'ORD-2847',
    coffee: 'Caffe Mocha',
    size: 'M',
    qty: 2,
    price: 9.06,
    image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=200&h=200&fit=crop',
    status: 'Delivered',
    date: 'Jan 15, 2025',
  },
  {
    id: 'ORD-2831',
    coffee: 'Caramel Latte',
    size: 'L',
    qty: 1,
    price: 5.20,
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=200&h=200&fit=crop',
    status: 'In Progress',
    date: 'Jan 17, 2025',
  },
  {
    id: 'ORD-2815',
    coffee: 'Iced Americano',
    size: 'S',
    qty: 3,
    price: 11.25,
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=200&h=200&fit=crop',
    status: 'Delivered',
    date: 'Jan 12, 2025',
  },
  {
    id: 'ORD-2790',
    coffee: 'Flat White',
    size: 'M',
    qty: 1,
    price: 4.90,
    image: 'https://images.unsplash.com/photo-1592663527359-cf6642f54cff?w=200&h=200&fit=crop',
    status: 'Cancelled',
    date: 'Jan 10, 2025',
  },
];

export default function OrderScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState('All');

  const tabs = ['All', 'Delivered', 'In Progress', 'Cancelled'];

  const filteredOrders =
    activeTab === 'All'
      ? sampleOrders
      : sampleOrders.filter((o) => o.status === activeTab);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Delivered':
        return '#4CAF50';
      case 'In Progress':
        return '#FF9800';
      case 'Cancelled':
        return '#E53935';
      default:
        return '#8D7B6A';
    }
  };

  const renderOrder = ({ item }) => (
    <TouchableOpacity
      style={styles.orderCard}
      activeOpacity={0.9}
      onPress={() =>
        item.status === 'In Progress' &&
        navigation.navigate('Delivery', { coffee: { name: item.coffee, image: item.image, price: item.price / item.qty }, quantity: item.qty, totalPrice: item.price })
      }
    >
      <Image source={{ uri: item.image }} style={styles.orderImage} />
      <View style={styles.orderInfo}>
        <Text style={styles.orderCoffee}>{item.coffee}</Text>
        <Text style={styles.orderDetail}>
          {item.size} . {item.qty} cup{item.qty > 1 ? 's' : ''} . {item.date}
        </Text>
        <View style={styles.orderBottom}>
          <Text style={styles.orderPrice}>${item.price.toFixed(2)}</Text>
          <View
            style={[
              styles.statusBadge,
              { backgroundColor: getStatusColor(item.status) + '18' },
            ]}
          >
            <Text
              style={[styles.statusText, { color: getStatusColor(item.status) }]}
            >
              {item.status}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Orders</Text>
        <TouchableOpacity style={styles.notifBtn}>
          <Image
            source={{ uri: 'https://img.icons8.com/ios/50/notification--v1.png' }}
            style={{ width: 22, height: 22, resizeMode: 'contain', tintColor: '#2C1810' }}
          />
          <View style={styles.notifDot} />
        </TouchableOpacity>
      </View>

      {/* Tabs */}
      <View style={styles.tabsRow}>
        <FlatList
          data={tabs}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.tab, activeTab === item && styles.tabActive]}
              onPress={() => setActiveTab(item)}
            >
              <Text
                style={[styles.tabText, activeTab === item && styles.tabTextActive]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>

      {/* Orders list */}
      <FlatList
        data={filteredOrders}
        keyExtractor={(item) => item.id}
        renderItem={renderOrder}
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Image
              source={{ uri: 'https://img.icons8.com/emoji/96/cup-of-coffee.png' }}
              style={{ width: 64, height: 64, resizeMode: 'contain', marginBottom: 12 }}
            />
            <Text style={styles.emptyTitle}>No orders yet</Text>
            <Text style={styles.emptySub}>Your order history will appear here</Text>
          </View>
        }
      />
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
  notifBtn: {
    position: 'relative',
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#2C1810',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 3,
  },
  notifDot: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#E53935',
  },
  tabsRow: {
    marginBottom: 20,
  },
  tab: {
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
  tabActive: {
    backgroundColor: '#C67C4E',
  },
  tabText: {
    fontSize: 12,
    fontFamily: 'Poppins-Medium',
    color: '#8D7B6A',
  },
  tabTextActive: {
    color: '#FFFFFF',
  },
  orderCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 14,
    marginBottom: 14,
    shadowColor: '#2C1810',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 4,
  },
  orderImage: {
    width: 72,
    height: 72,
    borderRadius: 16,
    resizeMode: 'cover',
    backgroundColor: '#F0E4D7',
  },
  orderInfo: {
    flex: 1,
    marginLeft: 14,
    justifyContent: 'space-between',
  },
  orderCoffee: {
    fontSize: 15,
    fontFamily: 'Poppins-SemiBold',
    color: '#2C1810',
  },
  orderDetail: {
    fontSize: 12,
    fontFamily: 'Poppins-Regular',
    color: '#A08D7B',
    marginTop: 2,
  },
  orderBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  orderPrice: {
    fontSize: 16,
    fontFamily: 'Poppins-Bold',
    color: '#C67C4E',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 11,
    fontFamily: 'Poppins-SemiBold',
  },
  emptyState: {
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