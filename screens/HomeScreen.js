// screens/HomeScreen.js
import React from 'react';
import { ScrollView, Text, StyleSheet, View, ImageBackground, TouchableOpacity, Alert } from 'react-native';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase/firebase';

const PLACES = [
  { id: '1', name: 'Patan Darbhai Square', image: require('../assets/patan.jpg'), review: 'Beautiful heritage site.' },
  { id: '2', name: 'Fewa Lake', image: require('../assets/phewa.jpg'), review: 'Amazing view of the lake.' },
  { id: '3', name: 'Swayambhunath', image: require('../assets/swayambhu.jpg'), review: 'Historic temple on the hill.' },
];

export default function HomeScreen({ navigation }) {

  const handleLogout = () => {
    signOut(auth)
      .then(() => {
        navigation.replace('Login'); // back to login
      })
      .catch(error => {
        Alert.alert("Logout Failed", error.message);
      });
  };

  return (
    <View style={{ flex: 1 }}>
      {/* Header with Logout */}
      <View style={styles.headerContainer}>
        <Text style={styles.header}>🌄 Explore Nepal 🇳🇵</Text>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.container}>
        {PLACES.map(place => (
          <TouchableOpacity key={place.id} onPress={() => navigation.navigate('PlaceDetail', { place })}>
            <ImageBackground source={place.image} style={styles.card} imageStyle={{ borderRadius: 15 }}>
              <View style={styles.overlay}>
                <Text style={styles.cardTitle}>{place.name}</Text>
                <Text style={styles.cardReview}>{place.review}</Text>
              </View>
            </ImageBackground>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: '#E5F0FF' },
  headerContainer: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingHorizontal: 15, 
    paddingTop: 15,
    paddingBottom: 10,
    backgroundColor: '#FFD166', // bright, warm, attractive but not too harsh
  },
  header: { fontSize: 24, fontWeight: 'bold', color: '#1d3557' }, // deep blue for contrast
  logoutButton: { 
    backgroundColor: '#EF476F', 
    paddingVertical: 6, 
    paddingHorizontal: 12, 
    borderRadius: 20 
  },
  logoutText: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
  card: { 
    height: 200, 
    marginBottom: 15, 
    justifyContent: 'flex-end', 
  },
  overlay: { 
    backgroundColor: 'rgba(0,0,0,0.4)', 
    padding: 15, 
    borderBottomLeftRadius: 15, 
    borderBottomRightRadius: 15 
  },
  cardTitle: { fontSize: 22, color: '#fff', fontWeight: 'bold' },
  cardReview: { fontSize: 16, color: '#fff', marginTop: 5 }
});
