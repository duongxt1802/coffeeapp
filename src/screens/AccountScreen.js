import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

const menuItems = [
  {
    id: 1,
    icon: 'https://img.icons8.com/fluency/48/user-male-circle--v1.png',
    label: 'My Profile',
    color: '#C67C4E',
  },
  {
    id: 2,
    icon: 'https://img.icons8.com/fluency/48/shopping-bag--v1.png',
    label: 'My Orders',
    color: '#4CAF50',
  },
  {
    id: 3,
    icon: 'https://img.icons8.com/fluency/48/heart--v1.png',
    label: 'Favorites',
    color: '#E53935',
  },
  {
    id: 4,
    icon: 'https://img.icons8.com/fluency/48/card-in-hand--v1.png',
    label: 'Payment Methods',
    color: '#FF9800',
  },
  {
    id: 5,
    icon: 'https://img.icons8.com/fluency/48/marker--v1.png',
    label: 'Delivery Address',
    color: '#2196F3',
  },
  {
    id: 6,
    icon: 'https://img.icons8.com/fluency/48/settings--v1.png',
    label: 'Settings',
    color: '#8D7B6A',
  },
  {
    id: 7,
    icon: 'https://img.icons8.com/fluency/48/question-mark--v1.png',
    label: 'Help & Support',
    color: '#9C27B0',
  },
  {
    id: 8,
    icon: 'https://img.icons8.com/fluency/48/logout-rounded--v1.png',
    label: 'Log Out',
    color: '#E53935',
  },
];

export default function AccountScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Account</Text>
          <TouchableOpacity style={styles.editBtn}>
            <Image
              source={{ uri: 'https://img.icons8.com/ios/24/edit--v1.png' }}
              style={{ width: 18, height: 18, resizeMode: 'contain', tintColor: '#C67C4E' }}
            />
          </TouchableOpacity>
        </View>

        {/* Profile card */}
        <View style={styles.profileCard}>
          <View style={styles.avatarBox}>
            <Image
              source={{ uri: 'https://img.icons8.com/fluency/96/user-male-circle--v1.png' }}
              style={{ width: 80, height: 80, resizeMode: 'contain' }}
            />
          </View>
          <Text style={styles.profileName}>Alex Johnson</Text>
          <Text style={styles.profileEmail}>alex.johnson@email.com</Text>

          {/* Stats row - chỉ 1 lần */}
          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statNum}>24</Text>
              <Text style={styles.statLabel}>Orders</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statBox}>
              <Text style={styles.statNum}>8</Text>
              <Text style={styles.statLabel}>Favorites</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statBox}>
              <Text style={styles.statNum}>$148</Text>
              <Text style={styles.statLabel}>Spent</Text>
            </View>
          </View>
        </View>

        {/* Rewards banner */}
        <View style={styles.rewardBanner}>
          <View style={{ flex: 1 }}>
            <Text style={styles.rewardTitle}>Coffee Rewards</Text>
            <Text style={styles.rewardSub}>3 more cups for a free one!</Text>
            <View style={styles.progressBg}>
              <View style={[styles.progressFill, { width: '71%' }]} />
            </View>
            <Text style={styles.progressText}>7/10 cups</Text>
          </View>
          <Image
            source={{ uri: 'https://img.icons8.com/emoji/64/trophy--v1.png' }}
            style={{ width: 56, height: 56, resizeMode: 'contain' }}
          />
        </View>

        {/* Menu items */}
        <View style={styles.menuSection}>
          {menuItems.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.menuItem}
              activeOpacity={0.7}
              onPress={() => {
                if (item.label === 'My Orders') {
                  navigation.navigate('OrderTab');
                }
              }}
            >
              <View style={[styles.menuIconBox, { backgroundColor: item.color + '18' }]}>
                <Image
                  source={{ uri: item.icon }}
                  style={{ width: 22, height: 22, resizeMode: 'contain' }}
                />
              </View>
              <Text style={styles.menuLabel}>{item.label}</Text>
              <Image
                source={{ uri: 'https://img.icons8.com/ios/24/chevron-right--v1.png' }}
                style={{ width: 16, height: 16, resizeMode: 'contain', tintColor: '#C8BAA8' }}
              />
            </TouchableOpacity>
          ))}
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
    marginBottom: 24,
  },
  headerTitle: {
    fontSize: 24,
    fontFamily: 'Poppins-Bold',
    color: '#2C1810',
  },
  editBtn: {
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
  profileCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#2C1810',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 14,
    elevation: 5,
    marginBottom: 20,
  },
  avatarBox: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#FFF5EC',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  profileName: {
    fontSize: 20,
    fontFamily: 'Poppins-Bold',
    color: '#2C1810',
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 13,
    fontFamily: 'Poppins-Regular',
    color: '#A08D7B',
    marginBottom: 20,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
  },
  statNum: {
    fontSize: 20,
    fontFamily: 'Poppins-Bold',
    color: '#2C1810',
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 11,
    fontFamily: 'Poppins-Regular',
    color: '#A08D7B',
  },
  statDivider: {
    width: 1,
    height: 36,
    backgroundColor: '#F0E4D7',
  },
  rewardBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#C67C4E',
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#C67C4E',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
  },
  rewardTitle: {
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  rewardSub: {
    fontSize: 12,
    fontFamily: 'Poppins-Regular',
    color: '#FDE8D0',
    marginBottom: 12,
  },
  progressBg: {
    height: 6,
    borderRadius: 3,
    backgroundColor: '#FFFFFF33',
    marginBottom: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
    backgroundColor: '#FFFFFF',
  },
  progressText: {
    fontSize: 11,
    fontFamily: 'Poppins-SemiBold',
    color: '#FDE8D0',
  },
  menuSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#2C1810',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 4,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 16,
    borderBottomColor: '#F5EDE6',
    borderBottomWidth: 1,
  },
  menuIconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  menuLabel: {
    flex: 1,
    fontSize: 14,
    fontFamily: 'Poppins-Medium',
    color: '#2C1810',
  },
});