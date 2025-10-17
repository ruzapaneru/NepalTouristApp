import React from 'react';
import { ScrollView, Image, StyleSheet, Dimensions, View, Text } from 'react-native';

const { width } = Dimensions.get('window');

export default function ImageSlider({ images }) {
  if (!images || images.length === 0) {
    return (
      <View style={{ alignItems: 'center', padding: 20 }}>
        <Text>No images found!</Text>
      </View>
    );
  }

  return (
    <ScrollView horizontal pagingEnabled style={styles.container}>
      {images.map((img, index) => (
        <Image key={index} source={img} style={styles.image} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { width, height: 200, backgroundColor: '#ccc' },
  image: { width, height: 200, resizeMode: 'cover' },
});
