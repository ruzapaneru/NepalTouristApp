import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, FlatList, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

// === PLACE DATA ===
const DATA = {
  Patan: {
    foods: [
      { name: 'Juju Dhau', image: require('../assets/juju_dhau.jpg') },
      { name: 'Chatamari', image: require('../assets/chatamari.jpg') },

      { name: 'Momo', image: require('../assets/momo.jpg') },
      { name: 'Yomari', image: require('../assets/yomari.jpg') },
    ],
    things: [
      { name: 'Durbar Square', image: require('../assets/durbar_square.jpg') },
      { name: 'Pottery Square', image: require('../assets/pottery_square.jpg') },
      { name: 'Cultural Show', image: require('../assets/cultural_show.jpg') },
      { name: 'Local Market', image: require('../assets/local_market.jpg') },
    ],
    hotels: [
      { name: 'Hotel Heritage', image: require('../assets/hotel_heritage.jpg') },
      { name: 'Lalitpur Lodge', image: require('../assets/lalitpur_lodge.jpg') },
    ],
  },

  Fewa: {
    foods: [
      { name: 'Fish Curry', image: require('../assets/fish_curry.jpg') },
      { name: 'Local Snacks', image: require('../assets/local_snacks.jpg') },
    ],
    things: [
      { name: 'Boating at Lake', image: require('../assets/boating_lake.jpg') },
      { name: 'Barahi Temple', image: require('../assets/barahi_temple.jpg') },
      { name: 'Hiking Trail', image: require('../assets/hiking_trail.jpg') },
    ],
    hotels: [
      { name: 'Lake View Resort', image: require('../assets/lake_view_resort.jpg') },
      { name: 'Fewa Guesthouse', image: require('../assets/fewa_guesthouse.jpg') },
      { name: 'Peaceful Stay', image: require('../assets/peaceful_stay.jpg') },
    ],
  },

  Swayambhunath: {
    foods: [
      { name: 'Thukpa', image: require('../assets/thukpa.jpg') },
      { name: 'Tea Stall', image: require('../assets/tea_stall.jpg') },
    ],
    things: [
      { name: 'Stupa Climb', image: require('../assets/stupa_climb.jpg') },
      { name: 'Monkey Watch', image: require('../assets/monkey_watch.jpg') },
    ],
    hotels: [
      { name: 'Monkey View Hotel', image: require('../assets/monkey_view_hotel.jpg') },
      { name: 'Swayambhu Guesthouse', image: require('../assets/swayambhu_guesthouse.jpg') },
    ],
  },
};

export default function FoodHotelsScreen({ route }) {
  const { placeName } = route.params;
  const [selectedTab, setSelectedTab] = useState('foods');

  const placeData = DATA[placeName] || DATA['Patan']; // default fallback

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image source={item.image} style={styles.image} />
      <Text style={styles.title}>{item.name}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>{placeName} — Explore & Enjoy</Text>

      {/* Tabs */}
      <View style={styles.tabs}>
        {['foods', 'things', 'hotels'].map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tabButton, selectedTab === tab && styles.activeTab]}
            onPress={() => setSelectedTab(tab)}
          >
            <Text style={[styles.tabText, selectedTab === tab && styles.activeTabText]}>
              {tab === 'foods'
                ? 'Famous Food'
                : tab === 'things'
                ? 'Things To Do'
                : 'Hotels'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Content */}
      <FlatList
        data={placeData[selectedTab]}
        keyExtractor={(item, index) => index.toString()}
        renderItem={renderItem}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 10 }}
      />
    </View>
  );
}

// === STYLES ===
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
    marginVertical: 10,
    color: '#333',
  },
  tabs: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 15,
    paddingVertical: 10,
  },
  tabButton: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: '#eee',
  },
  activeTab: {
    backgroundColor: '#4CAF50',
  },
  tabText: { fontSize: 15, color: '#555', fontWeight: '500' },
  activeTabText: { color: '#fff' },
  card: {
    width: width * 0.7,
    backgroundColor: '#f9f9f9',
    borderRadius: 15,
    marginRight: 15,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 200,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    padding: 10,
  },
});
