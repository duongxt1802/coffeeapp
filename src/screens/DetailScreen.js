import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';

export default function DetailScreen({ route, navigation }) {
  const { coffee } = route.params;
  const [selectedSize, setSelectedSize] = useState(0);
  const [selectedExtras, setSelectedExtras] = useState([]);
  const [quantity, setQuantity] = useState(1);

  const toggleExtra = (extra) => {
    setSelectedExtras((prev) =>
      prev.includes(extra) ? prev.filter((e) => e !== extra) : [...prev, extra]
    );
  };

  const totalPrice = (coffee.price + selectedExtras.length * 0.5) * quantity;

  const handleAddToCart = () => {
    navigation.navigate('Delivery', { coffee, quantity, totalPrice, selectedSize: coffee.sizes[selectedSize], selectedExtras });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => navigation.goBack()}
          >
            <Image
              source={{ uri: 'https://img.icons8.com/ios/50/arrow-back--v1.png' }}
              style={{ width: 22, height: 22, resizeMode: 'contain', tintColor: '#2C1810' }}
            />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Detail</Text>
          <TouchableOpacity style={styles.shareBtn}>
            <Image
              source={{ uri: 'https://img.icons8.com/ios/50/share--v1.png' }}
              style={{ width: 22, height: 22, resizeMode: 'contain', tintColor: '#2C1810' }}
            />
          </TouchableOpacity>
        </View>

        <ScrollView showsVerticalScrollIndicator={false} bounces>
          {/* Product image */}
          <View style={styles.imageSection}>
            <View style={styles.imageBox}>
              <Image source={{ uri: coffee.image }} style={styles.image} />
            </View>
            {/* Coffee beans decoration */}
            <View style={styles.beanDeco1}>
              <Image
                source={{ uri: 'https://img.icons8.com/emoji/48/coffee-bean-emoji.png' }}
                style={{ width: 36, height: 36 }}
              />
            </View>
            <View style={styles.beanDeco2}>
              <Image
                source={{ uri: 'https://img.icons8.com/emoji/48/coffee-bean-emoji.png' }}
                style={{ width: 28, height: 28 }}
              />
            </View>
          </View>

          {/* Info section */}
          <View style={styles.infoSection}>
            <View style={styles.nameRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{coffee.name}</Text>
                <View style={styles.ratingRow}>
                  <Image
                    source={{ uri: 'https://img.icons8.com/fluency/24/star.png' }}
                    style={{ width: 16, height: 16, resizeMode: 'contain' }}
                  />
                  <Text style={styles.ratingText}>{coffee.rating}</Text>
                  <Text style={styles.reviewText}>({coffee.reviews} reviews)</Text>
                </View>
              </View>
              <View style={styles.priceBox}>
                <Text style={styles.price}>${coffee.price.toFixed(2)}</Text>
              </View>
            </View>

            {/* Description */}
            <Text style={styles.descTitle}>Description</Text>
            <Text style={styles.descText}>{coffee.description}</Text>

            {/* Size */}
            <Text style={styles.sizeTitle}>Size</Text>
            <View style={styles.sizeRow}>
              {coffee.sizes.map((size, i) => (
                <TouchableOpacity
                  key={size}
                  style={[styles.sizeBtn, selectedSize === i && styles.sizeBtnActive]}
                  onPress={() => setSelectedSize(i)}
                >
                  <Text
                    style={[styles.sizeText, selectedSize === i && styles.sizeTextActive]}
                  >
                    {size}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Extras */}
            <Text style={styles.extrasTitle}>Extras</Text>
            <View style={styles.extrasGrid}>
              {coffee.extras.map((extra) => (
                <TouchableOpacity
                  key={extra}
                  style={[
                    styles.extraChip,
                    selectedExtras.includes(extra) && styles.extraChipActive,
                  ]}
                  onPress={() => toggleExtra(extra)}
                >
                  <Text
                    style={[
                      styles.extraText,
                      selectedExtras.includes(extra) && styles.extraTextActive,
                    ]}
                  >
                    {extra}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </ScrollView>

        {/* Bottom bar */}
        <View style={styles.bottomBar}>
          {/* Quantity */}
          <View style={styles.qtyBox}>
            <TouchableOpacity
              style={styles.qtyBtn}
              onPress={() => setQuantity(Math.max(1, quantity - 1))}
            >
              <Image
                source={{ uri: 'https://img.icons8.com/fluency/24/minus.png' }}
                style={{ width: 16, height: 16, resizeMode: 'contain', tintColor: '#C67C4E' }}
              />
            </TouchableOpacity>
            <Text style={styles.qtyText}>{quantity}</Text>
            <TouchableOpacity
              style={styles.qtyBtn}
              onPress={() => setQuantity(quantity + 1)}
            >
              <Image
                source={{ uri: 'https://img.icons8.com/fluency/24/plus.png' }}
                style={{ width: 16, height: 16, resizeMode: 'contain', tintColor: '#C67C4E' }}
              />
            </TouchableOpacity>
          </View>

          {/* Add to cart button */}
          <TouchableOpacity style={styles.cartBtn} onPress={handleAddToCart} activeOpacity={0.85}>
            <Text style={styles.cartBtnText}>Add to Cart</Text>
            <Text style={styles.cartBtnPrice}>${totalPrice.toFixed(2)}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FDF6EE',
  },
  container: {
    flex: 1,
    backgroundColor: '#FDF6EE',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 8,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#2C1810',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 3,
  },
  headerTitle: {
    fontSize: 18,
    fontFamily: 'Poppins-SemiBold',
    color: '#2C1810',
  },
  shareBtn: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#2C1810',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 3,
  },
  imageSection: {
    position: 'relative',
    alignItems: 'center',
    paddingVertical: 10,
  },
  imageBox: {
    width: 240,
    height: 240,
    borderRadius: 120,
    overflow: 'hidden',
    shadowColor: '#C67C4E',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 24,
    elevation: 10,
    backgroundColor: '#F0E4D7',
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  beanDeco1: {
    position: 'absolute',
    top: 0,
    right: 40,
    opacity: 0.5,
  },
  beanDeco2: {
    position: 'absolute',
    bottom: 20,
    left: 36,
    opacity: 0.4,
  },
  infoSection: {
    paddingHorizontal: 24,
    paddingTop: 10,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  name: {
    fontSize: 24,
    fontFamily: 'Poppins-Bold',
    color: '#2C1810',
    marginBottom: 6,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: 14,
    fontFamily: 'Poppins-SemiBold',
    color: '#2C1810',
    marginLeft: 4,
  },
  reviewText: {
    fontSize: 12,
    fontFamily: 'Poppins-Regular',
    color: '#A08D7B',
    marginLeft: 2,
  },
  priceBox: {
    backgroundColor: '#FFF5EC',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 14,
  },
  price: {
    fontSize: 20,
    fontFamily: 'Poppins-Bold',
    color: '#C67C4E',
  },
  descTitle: {
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
    color: '#2C1810',
    marginBottom: 8,
  },
  descText: {
    fontSize: 13,
    fontFamily: 'Poppins-Regular',
    color: '#8D7B6A',
    lineHeight: 22,
    marginBottom: 24,
  },
  sizeTitle: {
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
    color: '#2C1810',
    marginBottom: 12,
  },
  sizeRow: {
    flexDirection: 'row',
    marginBottom: 24,
  },
  sizeBtn: {
    width: 60,
    height: 44,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    shadowColor: '#2C1810',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  sizeBtnActive: {
    backgroundColor: '#C67C4E',
    shadowColor: '#C67C4E',
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  sizeText: {
    fontSize: 14,
    fontFamily: 'Poppins-SemiBold',
    color: '#8D7B6A',
  },
  sizeTextActive: {
    color: '#FFFFFF',
  },
  extrasTitle: {
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
    color: '#2C1810',
    marginBottom: 12,
  },
  extrasGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 24,
    gap: 8,
  },
  extraChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    shadowColor: '#2C1810',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  extraChipActive: {
    backgroundColor: '#C67C4E',
  },
  extraText: {
    fontSize: 12,
    fontFamily: 'Poppins-Medium',
    color: '#8D7B6A',
  },
  extraTextActive: {
    color: '#FFFFFF',
  },
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
    paddingBottom: 30,
    backgroundColor: '#FDF6EE',
    borderTopColor: '#E8D5C0',
    borderTopWidth: 1,
  },
  qtyBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingHorizontal: 6,
    paddingVertical: 4,
    shadowColor: '#2C1810',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 3,
    marginRight: 16,
  },
  qtyBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: '#FFF5EC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyText: {
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
    color: '#2C1810',
    marginHorizontal: 8,
    minWidth: 24,
    textAlign: 'center',
  },
  cartBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#C67C4E',
    paddingHorizontal: 24,
    paddingVertical: 18,
    borderRadius: 18,
    shadowColor: '#C67C4E',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 14,
    elevation: 8,
  },
  cartBtnText: {
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
    color: '#FFFFFF',
  },
  cartBtnPrice: {
    fontSize: 18,
    fontFamily: 'Poppins-Bold',
    color: '#FFFFFF',
  },
});