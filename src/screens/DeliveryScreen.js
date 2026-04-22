import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
} from 'react-native';

export default function DeliveryScreen({ route, navigation }) {
  // Nhận dữ liệu từ DetailScreen, nếu không có thì dùng dữ liệu mặc định
  const { coffee, quantity, totalPrice } = route.params || {
    coffee: { 
      name: 'Caffe Mocha', 
      image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=200&h=200&fit=crop', 
      price: 4.53 
    },
    quantity: 1,
    totalPrice: 4.53,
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
          <Text style={styles.headerTitle}>Delivery</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView showsVerticalScrollIndicator={false}>
          
          {/* Map placeholder */}
          <View style={styles.mapBox}>
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&h=400&fit=crop' }}
              style={styles.mapImage}
            />
            {/* Marker trên bản đồ */}
            <View style={styles.marker}>
              <View style={styles.markerDot} />
              <View style={styles.markerPulse} />
            </View>
            {/* Thẻ địa chỉ nổi trên map */}
            <View style={styles.addressCard}>
              <View style={styles.addressIcon}>
                <Image
                  source={{ uri: 'https://img.icons8.com/fluency/24/marker--v1.png' }}
                  style={{ width: 18, height: 18, resizeMode: 'contain' }}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.addressLabel}>Delivery to</Text>
                <Text style={styles.addressText}>123 Coffee Street, Downtown</Text>
              </View>
              <Image
                source={{ uri: 'https://img.icons8.com/ios/24/edit--v1.png' }}
                style={{ width: 18, height: 18, resizeMode: 'contain', tintColor: '#C67C4E' }}
              />
            </View>
          </View>

          {/* Thông tin tài xế */}
          <View style={styles.deliveryInfo}>
            <View style={styles.deliveryRow}>
              <View style={styles.driverAvatar}>
                <Image
                  source={{ uri: 'https://img.icons8.com/fluency/48/driver--v1.png' }}
                  style={{ width: 44, height: 44, resizeMode: 'contain' }}
                />
              </View>
              <View style={{ flex: 1, marginLeft: 14 }}>
                <Text style={styles.driverName}>Sam Wilson</Text>
                <Text style={styles.driverVehicle}>Your rider</Text>
              </View>
              <TouchableOpacity style={styles.callBtn}>
                <Image
                  source={{ uri: 'https://img.icons8.com/fluency/24/call-male--v1.png' }}
                  style={{ width: 20, height: 20, resizeMode: 'contain', tintColor: '#FFFFFF' }}
                />
              </TouchableOpacity>
              <TouchableOpacity style={[styles.callBtn, { marginLeft: 8 }]}>
                <Image
                  source={{ uri: 'https://img.icons8.com/fluency/24/chat--v1.png' }}
                  style={{ width: 20, height: 20, resizeMode: 'contain', tintColor: '#FFFFFF' }}
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* Timeline trạng thái đơn hàng */}
          <View style={styles.timeline}>
            <Text style={styles.timelineTitle}>Order Status</Text>

            <View style={styles.timelineItem}>
              <View style={styles.timelineDotDone} />
              <View style={styles.timelineLineDone} />
              <View style={styles.timelineContent}>
                <Text style={styles.timelineTextDone}>Order Placed</Text>
                <Text style={styles.timelineTime}>10:30 AM</Text>
              </View>
            </View>

            <View style={styles.timelineItem}>
              <View style={styles.timelineDotDone} />
              <View style={styles.timelineLineDone} />
              <View style={styles.timelineContent}>
                <Text style={styles.timelineTextDone}>Preparing</Text>
                <Text style={styles.timelineTime}>10:35 AM</Text>
              </View>
            </View>

            <View style={styles.timelineItem}>
              <View style={styles.timelineDotActive} />
              <View style={styles.timelineLinePending} />
              <View style={styles.timelineContent}>
                <Text style={styles.timelineTextActive}>On the way</Text>
                <Text style={styles.timelineTime}>~15 min</Text>
              </View>
            </View>

            <View style={styles.timelineItem}>
              <View style={styles.timelineDotPending} />
              <View style={styles.timelineContent}>
                <Text style={styles.timelineTextPending}>Delivered</Text>
                <Text style={styles.timelineTime}>Estimated 10:55 AM</Text>
              </View>
            </View>
          </View>

          {/* Tóm tắt đơn hàng */}
          <View style={styles.summaryCard}>
            <Text style={styles.summaryTitle}>Order Summary</Text>
            <View style={styles.summaryRow}>
              <View style={styles.summaryCoffee}>
                <Image
                  source={{ uri: coffee.image }}
                  style={styles.summaryImage}
                />
                <View>
                  <Text style={styles.summaryName}>{coffee.name}</Text>
                  <Text style={styles.summaryQty}>x{quantity}</Text>
                </View>
              </View>
              <Text style={styles.summaryPrice}>${totalPrice.toFixed(2)}</Text>
            </View>
            <View style={styles.summaryDivider} />
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Delivery Fee</Text>
              <Text style={styles.summaryValueFree}>Free</Text>
            </View>
            <View style={styles.summaryDivider} />
            <View style={styles.summaryRow}>
              <Text style={styles.summaryTotal}>Total</Text>
              <Text style={styles.summaryTotalPrice}>${totalPrice.toFixed(2)}</Text>
            </View>
          </View>
          
        </ScrollView>

        {/* Nút bấm ở dưới cùng */}
        <View style={styles.bottomBar}>
          <TouchableOpacity style={styles.trackBtn} activeOpacity={0.85}>
            <Image
              source={{ uri: 'https://img.icons8.com/fluency/24/route--v1.png' }}
              style={{ width: 20, height: 20, resizeMode: 'contain', tintColor: '#FFFFFF', marginRight: 8 }}
            />
            <Text style={styles.trackBtnText}>Track Order Live</Text>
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
  mapBox: {
    height: 220,
    marginHorizontal: 24,
    borderRadius: 24,
    overflow: 'hidden',
    position: 'relative',
  },
  mapImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  marker: {
    position: 'absolute',
    top: '40%',
    left: '50%',
    marginLeft: -8,
    alignItems: 'center',
  },
  markerDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#C67C4E',
    borderWidth: 3,
    borderColor: '#FFFFFF',
    zIndex: 2,
  },
  markerPulse: {
    position: 'absolute',
    top: -8,
    left: -8,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#C67C4E33',
    zIndex: 1,
  },
  addressCard: {
    position: 'absolute',
    bottom: 14,
    left: 14,
    right: 14,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    shadowColor: '#2C1810',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6,
  },
  addressIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#FFF5EC',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  addressLabel: {
    fontSize: 11,
    fontFamily: 'Poppins-Regular',
    color: '#A08D7B',
  },
  addressText: {
    fontSize: 13,
    fontFamily: 'Poppins-SemiBold',
    color: '#2C1810',
  },
  deliveryInfo: {
    paddingHorizontal: 24,
    marginTop: 20,
  },
  deliveryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    shadowColor: '#2C1810',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 4,
  },
  driverAvatar: {
    width: 50,
    height: 50,
    borderRadius: 16,
    backgroundColor: '#FFF5EC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  driverName: {
    fontSize: 15,
    fontFamily: 'Poppins-SemiBold',
    color: '#2C1810',
  },
  driverVehicle: {
    fontSize: 12,
    fontFamily: 'Poppins-Regular',
    color: '#A08D7B',
  },
  callBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: '#C67C4E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  timeline: {
    paddingHorizontal: 24,
    marginTop: 24,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#2C1810',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 4,
  },
  timelineTitle: {
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
    color: '#2C1810',
    marginBottom: 20,
  },
  timelineItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    position: 'relative',
  },
  timelineDotDone: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#C67C4E',
    marginTop: 2,
    zIndex: 2,
  },
  timelineDotActive: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#C67C4E',
    marginTop: 2,
    zIndex: 2,
    shadowColor: '#C67C4E',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 6,
    elevation: 4,
  },
  timelineDotPending: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#E8D5C0',
    marginTop: 2,
    zIndex: 2,
  },
  timelineLineDone: {
    position: 'absolute',
    left: 6,
    top: 18,
    width: 2,
    height: 28,
    backgroundColor: '#C67C4E',
    zIndex: 1,
  },
  timelineLinePending: {
    position: 'absolute',
    left: 6,
    top: 18,
    width: 2,
    height: 28,
    backgroundColor: '#E8D5C0',
    zIndex: 1,
  },
  timelineContent: {
    marginLeft: 14,
    flex: 1,
    paddingBottom: 20,
  },
  timelineTextDone: {
    fontSize: 14,
    fontFamily: 'Poppins-SemiBold',
    color: '#2C1810',
  },
  timelineTextActive: {
    fontSize: 14,
    fontFamily: 'Poppins-SemiBold',
    color: '#C67C4E',
  },
  timelineTextPending: {
    fontSize: 14,
    fontFamily: 'Poppins-Medium',
    color: '#A08D7B',
  },
  timelineTime: {
    fontSize: 11,
    fontFamily: 'Poppins-Regular',
    color: '#A08D7B',
    marginTop: 2,
  },
  summaryCard: {
    marginHorizontal: 24,
    marginTop: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#2C1810',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 4,
    marginBottom: 20,
  },
  summaryTitle: {
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
    color: '#2C1810',
    marginBottom: 14,
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  summaryCoffee: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  summaryImage: {
    width: 50,
    height: 50,
    borderRadius: 14,
    resizeMode: 'cover',
    backgroundColor: '#F0E4D7',
    marginRight: 12,
  },
  summaryName: {
    fontSize: 14,
    fontFamily: 'Poppins-SemiBold',
    color: '#2C1810',
  },
  summaryQty: {
    fontSize: 12,
    fontFamily: 'Poppins-Regular',
    color: '#A08D7B',
  },
  summaryPrice: {
    fontSize: 15,
    fontFamily: 'Poppins-SemiBold',
    color: '#2C1810',
  },
  summaryDivider: {
    height: 1,
    backgroundColor: '#F0E4D7',
    marginVertical: 12,
  },
  summaryLabel: {
    fontSize: 13,
    fontFamily: 'Poppins-Regular',
    color: '#8D7B6A',
  },
  summaryValueFree: {
    fontSize: 13,
    fontFamily: 'Poppins-SemiBold',
    color: '#4CAF50',
  },
  summaryTotal: {
    fontSize: 15,
    fontFamily: 'Poppins-SemiBold',
    color: '#2C1810',
  },
  summaryTotalPrice: {
    fontSize: 18,
    fontFamily: 'Poppins-Bold',
    color: '#C67C4E',
  },
  bottomBar: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    paddingBottom: 30,
    backgroundColor: '#FDF6EE',
    borderTopColor: '#E8D5C0',
    borderTopWidth: 1,
  },
  trackBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#C67C4E',
    paddingVertical: 18,
    borderRadius: 18,
    shadowColor: '#C67C4E',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 14,
    elevation: 8,
  },
  trackBtnText: {
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
    color: '#FFFFFF',
  },
});