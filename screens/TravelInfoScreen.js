import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  Alert,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView
} from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';
import * as Location from 'expo-location';

export default function TravelInfoScreen() {
  const [destination, setDestination] = useState('');
  const [userLocation, setUserLocation] = useState(null);
  const [routeCoords, setRouteCoords] = useState([]);
  const [markers, setMarkers] = useState([]);
  const [transportOptions, setTransportOptions] = useState([]);

  const mapRef = useRef(null);

  const coordinatesMap = {
    patan: { latitude: 27.6729, longitude: 85.3239 },
    phewa: { latitude: 28.2300, longitude: 83.9630 },
    swayambhunath: { latitude: 27.7149, longitude: 85.2903 },
    hapa: { latitude: 27.5000, longitude: 85.1000 },
    ktm: { latitude: 27.7172, longitude: 85.3240 },
  };

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Denied', 'Allow location access to use this feature');
        return;
      }
      let location = await Location.getCurrentPositionAsync({});
      setUserLocation({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      });
    })();
  }, []);

  const calculateTransport = (start, end) => {
    const distance = Math.sqrt(
      Math.pow(start.latitude - end.latitude, 2) +
      Math.pow(start.longitude - end.longitude, 2)
    ) * 111; // distance in km

    let options = [];

    // Bus
    if (distance <= 20) options.push({ type: 'Bus', price: 'Rs 50-150' });
    else if (distance <= 100) options.push({ type: 'Bus', price: 'Rs 200-500' });
    else options.push({ type: 'Bus', price: 'Rs 1000-1500' });

    // Taxi / Pathao / Car
    if (distance <= 20) options.push({ type: 'Taxi / Pathao', price: 'Rs 300-500' });
    else if (distance <= 100) options.push({ type: 'Taxi / Car', price: 'Rs 1000-2500' });
    else options.push({ type: 'Taxi / Car', price: 'Rs 3000-5000' });

    // Flight for long distance (>100 km)
    if (distance > 100) {
      options.push({ type: 'Flight', price: `Rs 2500-5000` });
    }

    return options;
  };

  const showRoute = () => {
    if (!userLocation) {
      Alert.alert('Waiting for location', 'Fetching your current location...');
      return;
    }

    const destCoord = coordinatesMap[destination.toLowerCase()];
    if (!destCoord) {
      Alert.alert(
        'Invalid Input',
        'Please enter a valid destination: Patan, Phewa, Swayambhunath, Hapa, KTM'
      );
      return;
    }

    const newMarkers = [userLocation, destCoord];
    const newRouteCoords = [userLocation, destCoord];

    setMarkers(newMarkers);
    setRouteCoords(newRouteCoords);

    const options = calculateTransport(userLocation, destCoord);
    setTransportOptions(options);

    mapRef.current.fitToCoordinates(newRouteCoords, {
      edgePadding: { top: 100, right: 50, bottom: 100, left: 50 },
      animated: true,
    });
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding">
      <ScrollView style={styles.container}>
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Start: Your Current Location</Text>
          <TextInput
            placeholder="Enter Destination (Patan, Phewa, Swayambhunath, Hapa, KTM)"
            style={styles.input}
            value={destination}
            onChangeText={setDestination}
          />
          <TouchableOpacity style={styles.button} onPress={showRoute}>
            <Text style={styles.buttonText}>Show Route</Text>
          </TouchableOpacity>
        </View>

        {transportOptions.length > 0 && (
          <View style={styles.transportCard}>
            <Text style={styles.cardTitle}>Available Transport Options:</Text>
            {transportOptions.map((option, index) => (
              <View key={index} style={styles.optionRow}>
                <Text style={styles.optionType}>{option.type}</Text>
                <Text style={styles.optionPrice}>{option.price}</Text>
              </View>
            ))}
          </View>
        )}

        <MapView
          ref={mapRef}
          style={styles.map}
          initialRegion={{
            latitude: userLocation ? userLocation.latitude : 27.7172,
            longitude: userLocation ? userLocation.longitude : 85.3240,
            latitudeDelta: 0.05,
            longitudeDelta: 0.05,
          }}
        >
          {markers.map((coord, index) => (
            <Marker
              key={index}
              coordinate={coord}
              title={index === 0 ? 'You' : 'Destination'}
            />
          ))}

          {routeCoords.length === 2 && (
            <Polyline
              coordinates={routeCoords}
              strokeColor="#1d3557"
              strokeWidth={4}
            />
          )}
        </MapView>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f4f8' },
  inputContainer: { padding: 10 },
  label: { fontWeight: 'bold', marginBottom: 5, fontSize: 16, color: '#1d3557' },
  input: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#a8dadc',
    marginBottom: 10,
  },
  button: {
    backgroundColor: '#457b9d',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  transportCard: {
    backgroundColor: '#fff',
    margin: 10,
    padding: 12,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 3,
  },
  cardTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10, color: '#1d3557' },
  optionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
    borderBottomWidth: 0.5,
    borderColor: '#ccc',
  },
  optionType: { fontWeight: 'bold', color: '#1d3557' },
  optionPrice: { color: '#e63946', fontWeight: 'bold' },
  map: { height: 300, margin: 10, borderRadius: 12 },
});
