import React from 'react';
import { View, Image, Text, StyleSheet } from 'react-native';

export default function CategoryCard({ item, isActive }) {
  return (
    <View style={[styles.wrapper, isActive && styles.activeWrapper]}>
      <View style={[styles.imageBox, isActive && styles.activeImageBox]}>
        <Image source={{ uri: item.image }} style={styles.image} />
      </View>
      <Text style={[styles.name, isActive && styles.activeName]}>{item.name}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    marginRight: 20,
  },
  activeWrapper: {},
  imageBox: {
    width: 60,
    height: 60,
    borderRadius: 18,
    backgroundColor: '#F0E4D7',
    overflow: 'hidden',
    marginBottom: 8,
  },
  activeImageBox: {
    backgroundColor: '#C67C4E',
    shadowColor: '#C67C4E',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  name: {
    fontSize: 12,
    fontFamily: 'Poppins-Medium',
    color: '#8D7B6A',
  },
  activeName: {
    color: '#C67C4E',
    fontFamily: 'Poppins-SemiBold',
  },
});