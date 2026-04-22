import React from 'react';
import { View, Image, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function CoffeeCard({ item, onPress }) {
  return (
    <TouchableOpacity
      activeOpacity={0.9}
      style={styles.container}
      onPress={() => onPress(item)}
    >
      {/* Card background */}
      <View style={styles.cardBg}>
        {/* Hình ảnh sản phẩm */}
        <View style={styles.imageBox}>
          <Image source={{ uri: item.image }} style={styles.image} />
          {/* Nút yêu thích */}
          <TouchableOpacity style={styles.favBtn}>
            <Image
              source={{ uri: 'https://img.icons8.com/ios/50/like--v1.png' }}
              style={styles.favIcon}
            />
          </TouchableOpacity>
        </View>

        {/* Thông tin sản phẩm */}
        <View style={styles.info}>
          <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
          <Text style={styles.desc} numberOfLines={1}>{item.description}</Text>

          {/* Rating */}
          <View style={styles.ratingRow}>
            <Image
              source={{ uri: 'https://img.icons8.com/fluency/24/star.png' }}
              style={styles.starIcon}
            />
            <Text style={styles.ratingText}>{item.rating}</Text>
            <Text style={styles.reviewText}>({item.reviews})</Text>
          </View>

          {/* Giá + Nút thêm */}
          <View style={styles.bottomRow}>
            <Text style={styles.price}>${item.price.toFixed(2)}</Text>
            <TouchableOpacity style={styles.addBtn}>
              <Image
                source={{ uri: 'https://img.icons8.com/fluency/24/plus.png' }}
                style={{ width: 18, height: 18, tintColor: '#FFFFFF' }}
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 175,
    marginRight: 16,
  },
  cardBg: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#2C1810',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  imageBox: {
    height: 140,
    position: 'relative',
    backgroundColor: '#F5EDE6',
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  favBtn: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  favIcon: {
    width: 16,
    height: 16,
    resizeMode: 'contain',
  },
  info: {
    padding: 12,
  },
  name: {
    fontSize: 15,
    fontFamily: 'Poppins-SemiBold',
    color: '#2C1810',
    marginBottom: 2,
  },
  desc: {
    fontSize: 11,
    fontFamily: 'Poppins-Regular',
    color: '#A08D7B',
    marginBottom: 8,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  starIcon: {
    width: 14,
    height: 14,
    resizeMode: 'contain',
  },
  ratingText: {
    fontSize: 12,
    fontFamily: 'Poppins-SemiBold',
    color: '#2C1810',
    marginLeft: 4,
  },
  reviewText: {
    fontSize: 11,
    fontFamily: 'Poppins-Regular',
    color: '#A08D7B',
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  price: {
    fontSize: 18,
    fontFamily: 'Poppins-Bold',
    color: '#C67C4E',
  },
  addBtn: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: '#C67C4E',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#C67C4E',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
});