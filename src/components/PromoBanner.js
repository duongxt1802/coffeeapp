import React from 'react';
import { View, Image, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function PromoBanner({ promo }) {
  return (
    <TouchableOpacity activeOpacity={0.9} style={styles.container}>
      <Image source={{ uri: promo.image }} style={styles.bgImage} />
      <View style={[styles.overlay, { backgroundColor: promo.bgColor + 'CC' }]}>
        <Text style={styles.title}>{promo.title}</Text>
        <Text style={styles.subtitle}>{promo.subtitle}</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>Order Now</Text>
        </View>
      </View>
      {/* Hạt coffee trang trí */}
      <View style={styles.bean1}>
        <Image
          source={{ uri: 'https://img.icons8.com/emoji/48/coffee-bean-emoji.png' }}
          style={{ width: 32, height: 32 }}
        />
      </View>
      <View style={styles.bean2}>
        <Image
          source={{ uri: 'https://img.icons8.com/emoji/48/coffee-bean-emoji.png' }}
          style={{ width: 24, height: 24 }}
        />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 160,
    borderRadius: 20,
    overflow: 'hidden',
    position: 'relative',
  },
  bgImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
    position: 'absolute',
  },
  overlay: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 22,
    fontFamily: 'Poppins-Bold',
    color: '#FFFFFF',
    lineHeight: 30,
    maxWidth: 200,
  },
  subtitle: {
    fontSize: 13,
    fontFamily: 'Poppins-Regular',
    color: '#FDE8D0',
    marginTop: 4,
    marginBottom: 12,
  },
  badge: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 12,
    alignSelf: 'flex-start',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  badgeText: {
    fontSize: 12,
    fontFamily: 'Poppins-SemiBold',
    color: '#C67C4E',
  },
  bean1: {
    position: 'absolute',
    top: 12,
    right: 16,
    opacity: 0.7,
  },
  bean2: {
    position: 'absolute',
    bottom: 12,
    right: 40,
    opacity: 0.5,
  },
});