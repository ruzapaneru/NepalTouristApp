// screens/PlaceDetailScreen.js
import React, { useState, useEffect } from 'react';
import { ScrollView, Text, StyleSheet, TouchableOpacity, View, Dimensions } from 'react-native';
import ImageSlider from '../components/ImageSlider';

const { width } = Dimensions.get('window');

export default function PlaceDetailScreen({ route, navigation }) {
  const { place } = route.params || {};
  const [activeTab, setActiveTab] = useState('Overview');

  // Reset to Overview when screen is focused
  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      setActiveTab('Overview');
    });
    return unsubscribe;
  }, [navigation]);

  if (!place) return <Text>Place not found!</Text>;

  // Log the place name for debugging
  console.log('Selected place:', place.name);

  // Determine normalized place name
  const normalizedPlaceName = place.name.includes('Patan') ? 'Patan'
                            : place.name.includes('Fewa') ? 'Fewa'
                            : place.name.includes('Swayambhunath') ? 'Swayambhunath'
                            : 'Patan';

  // Images for slider
  const images = {
    Patan: [
      require('../assets/patan.jpg'),
      require('../assets/patan2.jpg'),
      require('../assets/patan3.jpg')
    ],
    Fewa: [
      require('../assets/phewa.jpg'),
      require('../assets/phewa2.jpg'),
      require('../assets/phewa3.jpg')
    ],
    Swayambhunath: [
      require('../assets/swayambhu.jpg'),
      require('../assets/swayambhu2.jpg'),
      require('../assets/swayambhu3.jpg')
    ],
  }[normalizedPlaceName];

  // Final enriched history and punchy facts
  const placeOverview = {
    Patan: {
      history: `Patan, also known as Lalitpur, is a mesmerizing city in the Kathmandu Valley, famed for its ancient Durbar Square and exquisite Newar architecture. The city’s palaces and temples are adorned with intricate carvings that tell stories of centuries past. Patan has been a hub for artisans for generations, preserving centuries-old traditions in metalwork, pottery, wood carving, and painting. Its narrow alleys hide vibrant markets filled with handcrafted jewelry, masks, and textiles. The bustling streets come alive during festivals like Rato Machhindranath Jatra, where music, colors, and devotion create an unforgettable experience. Walking here, you can feel the deep connection between culture, history, and daily life. Every corner offers a photo-worthy moment, from golden temple roofs to hidden courtyards. Patan is a city where every step uncovers layers of art, spirituality, and living heritage.`,
      facts: [
        'Krishna Mandir has no nails, carved entirely from stone.',
        'Over 50 temples in Durbar Square alone.',
        'Rato Machhindranath Jatra is Asia’s oldest chariot festival.',
        'Artisans still craft pottery using 1,000-year-old techniques.',
        'Local markets sell masks only made in Patan.',
      ],
    },
    Fewa: {
      history: `Fewa Lake, in the picturesque city of Pokhara, is a serene freshwater lake surrounded by majestic mountains. The calm waters mirror Annapurna and Machapuchare peaks, offering magical reflections especially at sunrise. A small island in the center hosts the Barahi Temple, visited by devotees for blessings. Lakeside cafes, charming walkways, and hidden trails make it perfect for exploration. Boating offers peaceful moments, while gentle waves reflect the surrounding natural beauty. Local fishermen and traditional settlements add authenticity to the experience. Every glance reveals a new aspect of Pokhara’s charm. Fewa Lake is not just a destination—it is a journey of tranquility, nature, and breathtaking views.`,
      facts: [
        'Barahi Temple sits on a tiny lake island.',
        'Early mornings show perfect mountain reflections.',
        'Local legend says a serpent lives beneath the lake.',
        'Boating here is magical at sunset.',
        'Lake changes color with seasons.',
      ],
    },
    Swayambhunath: {
      history: `Swayambhunath, or the Monkey Temple, rises atop a hill overlooking Kathmandu Valley. Its golden stupa, with the all-seeing eyes of Buddha, is iconic and mesmerizing. Hundreds of monkeys roam freely, adding life and charm. The site has been a center of Buddhist practice for over 1,500 years, featuring shrines, prayer wheels, and intricate carvings. Legends say the Kathmandu Valley was once a giant lake, and Swayambhu spontaneously rose from it, symbolizing enlightenment. Climbing its steps rewards visitors with panoramic city views and spiritual serenity. Colorful prayer flags flutter in the wind, and terraces offer peaceful corners for meditation. Swayambhunath is a blend of history, religion, nature, and mystique, making every visit unforgettable.`,
      facts: [
        'Over 1,500 years old.',
        'Buddha’s eyes painted on the stupa are all-seeing.',
        'Valley was once a giant mythical lake.',
        'Over 1,000 monkeys live here.',
        'Combines Buddhist and Hindu shrines.',
      ],
    },
  };

  const currentOverview = placeOverview[normalizedPlaceName];

  const handleTabPress = (tabName) => {
    setActiveTab(tabName);
    if (tabName === 'Travel Info') navigation.navigate('TravelInfo', { place });
    if (tabName === 'Food & Hotels') navigation.navigate('FoodHotels', { place });
  };

  return (
    <ScrollView style={styles.container}>
      {/* Tabs */}
      <View style={styles.tabContainer}>
        {['Overview', 'Travel Info', 'Food & Hotels'].map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[
              styles.tabButton,
              { backgroundColor: activeTab === tab ? '#6fa3ef' : '#8cb6ff' }
            ]}
            onPress={() => handleTabPress(tab)}
          >
            <Text style={styles.tabText}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Image Slider */}
      <ImageSlider images={images} />

      {/* Overview Section */}
      {activeTab === 'Overview' && (
        <View style={styles.historyBox}>
          <Text style={styles.heading}>History</Text>
          <Text style={styles.historyText}>{currentOverview.history}</Text>

          <Text style={[styles.heading, { marginTop: 20 }]}>Interesting Facts</Text>
          <View style={styles.factsContainer}>
            {currentOverview.facts.map((fact, index) => (
              <View key={index} style={styles.factCard}>
                <Text style={styles.factText}>• {fact}</Text>
              </View>
            ))}
          </View>
        </View>
      )}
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
    width: width,
    alignSelf: 'center',
  },
  tabButton: {
    flex: 1,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#d87c4f',
    marginBottom: 8,
  },
  historyBox: {
    backgroundColor: '#fde2c8',
    padding: 15,
  },
  historyText: {
    fontSize: 15,
    lineHeight: 24,
    color: '#3e3e3e',
  },
  factsContainer: {
    marginTop: 10,
    marginBottom: 15,
  },
  factCard: {
    backgroundColor: '#f7a072',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
  },
  factText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: 'bold',
  },
});
