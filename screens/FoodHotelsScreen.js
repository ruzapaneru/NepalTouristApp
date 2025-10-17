// screens/FoodHotelsScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions
} from 'react-native';

const { width } = Dimensions.get('window');

export default function FoodHotelsScreen({ route }) {
  const { place } = route.params || {};

  if (!place) return <Text style={styles.noDataText}>No place selected!</Text>;

  // Map place name to our PLACE_DATA keys
  let placeKey = '';
  if (place.name.includes('Patan')) placeKey = 'Patan';
  else if (place.name.includes('Fewa')) placeKey = 'Fewa';
  else if (place.name.includes('Swayambhunath')) placeKey = 'Swayambhunath';

  const PLACE_DATA = {
    Patan: {
      'Famous Food': [
        { id: '1', name: 'Juju Dhau', image: require('../assets/juju_dhau.jpg') },
        { id: '2', name: 'Chatamari', image: require('../assets/chatamari.jpg') },
        { id: '3', name: 'Momo', image: require('../assets/momo.jpg') },
        { id: '4', name: 'Yomari', image: require('../assets/yomari.jpg') },
      ],
      'Things to Do': [
        { id: '1', name: 'Durbar Square', image: require('../assets/durbar_square.jpg') },
        { id: '2', name: 'Pottery Square', image: require('../assets/pottery_square.jpg') },
        { id: '3', name: 'Cultural Shows', image: require('../assets/cultural_show.jpg') },
        { id: '4', name: 'Local Market', image: require('../assets/local_market.jpg') },
      ],
      Hotels: [
        { id: '1', name: 'Hotel Heritage', image: require('../assets/hotel_heritage.jpg') },
        { id: '2', name: 'Lalit Guest House', image: require('../assets/lalitpur_lodge.jpg') },
      ],
    },
    Fewa: {
      'Famous Food': [
        { id: '1', name: 'Fish Curry', image: require('../assets/fish_curry.jpg') },
        { id: '2', name: 'Local Snacks', image: require('../assets/local_snacks.jpg') },
        { id: '3', name: 'Phewa Tea', image: require('../assets/phewa.jpg') },
      ],
      'Things to Do': [
        { id: '1', name: 'Boating on Lake', image: require('../assets/boating_lake.jpg') },
        { id: '2', name: 'Visit Barahi Temple', image: require('../assets/barahi_temple.jpg') },
        { id: '3', name: 'Hiking Trails', image: require('../assets/hiking_trail.jpg') },
      ],
      Hotels: [
        { id: '1', name: 'Lake View Resort', image: require('../assets/lake_view_resort.jpg') },
        { id: '2', name: 'Fewa Guest House', image: require('../assets/fewa_guesthouse.jpg') },
        { id: '3', name: 'Peaceful Stay', image: require('../assets/peaceful_stay.jpg') },
      ],
    },
    Swayambhunath: {
      'Famous Food': [
        { id: '1', name: 'Thukpa', image: require('../assets/thukpa.jpg') },
        { id: '2', name: 'Tea Stalls', image: require('../assets/tea_stall.jpg') },
      ],
      'Things to Do': [
        { id: '1', name: 'Climb Stupa Steps', image: require('../assets/stupa_climb.jpg') },
        { id: '2', name: 'Monkey Watch', image: require('../assets/monkey_watch.jpg') },
      ],
      Hotels: [
        { id: '1', name: 'Monkey View Hotel', image: require('../assets/monkey_view_hotel.jpg') },
        { id: '2', name: 'Swayambhu Guest House', image: require('../assets/swayambhu_guesthouse.jpg') },
      ],
    },
  };

  const data = PLACE_DATA[placeKey];
  if (!data) return <Text style={styles.noDataText}>No data for this place!</Text>;

  const [activeTab, setActiveTab] = useState('Famous Food');

  return (
    <ScrollView style={styles.container}>
      {/* Tabs */}
      <View style={styles.tabContainer}>
        {['Famous Food', 'Things to Do', 'Hotels'].map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tabButton, activeTab === tab && styles.activeTabButton]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={styles.tabText}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Display items for the active tab */}
      <View style={styles.itemsContainer}>
        {data[activeTab].map((item) => (
          <View key={item.id} style={styles.itemCard}>
            <Image source={item.image} style={styles.itemImage} resizeMode="cover" />
            <Text style={styles.itemText}>{item.name}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fffaf0',
  },
  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 10,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 12,
    marginHorizontal: 5,
    backgroundColor: '#f7a072',
    borderRadius: 10,
    alignItems: 'center',
  },
  activeTabButton: {
    backgroundColor: '#ffb997',
  },
  tabText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  itemsContainer: {
    paddingHorizontal: 10,
    marginTop: 10,
  },
  itemCard: {
    marginBottom: 15,
    backgroundColor: '#fde2c8',
    borderRadius: 10,
    padding: 10,
    alignItems: 'center',
  },
  itemImage: {
    width: width - 40,
    height: 180,
    borderRadius: 10,
  },
  itemText: {
    marginTop: 8,
    fontSize: 16,
    fontWeight: 'bold',
    color: '#3e3e3e',
  },
  noDataText: {
    marginTop: 50,
    textAlign: 'center',
    fontSize: 18,
    color: '#333',
  },
});
