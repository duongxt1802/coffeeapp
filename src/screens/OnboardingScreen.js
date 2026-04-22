import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  Image,
  Dimensions,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Animated,
} from 'react-native';
import data from '../../data/data.json';

const { width, height } = Dimensions.get('window');

export default function OnboardingScreen({ navigation }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollRef = useRef(null);
  const dotAnim = useRef(new Animated.Value(0)).current;

  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    if (viewableItems.length > 0) {
      const idx = viewableItems[0].index;
      setCurrentIndex(idx);
      Animated.spring(dotAnim, {
        toValue: idx,
        useNativeDriver: true,
      }).start();
    }
  }).current;

  const viewabilityConfig = useRef({ itemVisiblePercentThreshold: 80 }).current;

  const handleNext = () => {
    if (currentIndex < data.onboarding.length - 1) {
      scrollRef.current.scrollToIndex({ index: currentIndex + 1 });
    } else {
      navigation.replace('MainTabs');
    }
  };

  const handleSkip = () => {
    navigation.replace('MainTabs');
  };

  return (
    <View style={styles.container}>
      {/* Skip button */}
      {currentIndex < data.onboarding.length - 1 && (
        <TouchableOpacity style={styles.skipBtn} onPress={handleSkip}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
      )}

      {/* Pages */}
      <FlatList
        ref={scrollRef}
        data={data.onboarding}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.page}>
            {/* Hình ảnh coffee cup - bo tròn lớn */}
            <View style={styles.imageWrapper}>
              <Image source={{ uri: item.image }} style={styles.image} />
              {/* Vòng tròn trang trí */}
              <View style={styles.circleDecor1} />
              <View style={styles.circleDecor2} />
            </View>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.subtitle}>{item.subtitle}</Text>
          </View>
        )}
      />

      {/* Dots indicator */}
      <View style={styles.dotsRow}>
        {data.onboarding.map((_, i) => (
          <View
            key={i}
            style={[
              styles.dot,
              i === currentIndex && { width: 32, backgroundColor: '#C67C4E' },
            ]}
          />
        ))}
      </View>

      {/* Nút Get Started / Next */}
      <TouchableOpacity style={styles.nextBtn} onPress={handleNext} activeOpacity={0.85}>
        <Text style={styles.nextBtnText}>
          {currentIndex === data.onboarding.length - 1 ? 'Get Started' : 'Next'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FDF6EE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  skipBtn: {
    position: 'absolute',
    top: 50,
    right: 24,
    zIndex: 10,
    padding: 8,
  },
  skipText: {
    fontSize: 16,
    fontFamily: 'Poppins-Medium',
    color: '#8D7B6A',
  },
  page: {
    width,
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  imageWrapper: {
    width: 280,
    height: 280,
    borderRadius: 140,
    overflow: 'hidden',
    marginBottom: 40,
    position: 'relative',
    shadowColor: '#C67C4E',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 10,
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  circleDecor1: {
    position: 'absolute',
    top: -20,
    right: -20,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#E8D5C0',
    opacity: 0.5,
  },
  circleDecor2: {
    position: 'absolute',
    bottom: 20,
    left: -15,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#C67C4E',
    opacity: 0.3,
  },
  title: {
    fontSize: 28,
    fontFamily: 'Poppins-Bold',
    color: '#2C1810',
    textAlign: 'center',
    lineHeight: 36,
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    color: '#8D7B6A',
    textAlign: 'center',
    lineHeight: 22,
    maxWidth: 320,
  },
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    marginTop: 20,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#E8D5C0',
    marginHorizontal: 4,
  },
  nextBtn: {
    backgroundColor: '#C67C4E',
    paddingHorizontal: 140,
    paddingVertical: 16,
    borderRadius: 16,
    marginBottom: 50,
    shadowColor: '#C67C4E',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 8,
  },
  nextBtnText: {
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
    color: '#FFFFFF',
  },
});