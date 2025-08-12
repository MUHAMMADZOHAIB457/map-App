import React, { useState } from "react";
import { useLocalSearchParams } from "expo-router";
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import Header from "../header";

export default function ProductDetails() {
  const params = useLocalSearchParams();
  const [cartCount, setCartCount] = useState(0);

  const handleAddToCart = () => {
    setCartCount(prev => prev + 1);
  };

  return (
    <View style={{ flex: 1 }}>
      {/* Pass cartCount to header */}
      <Header cartCount={cartCount} />

      <ScrollView contentContainerStyle={styles.container}>
        <Image
          source={{ uri: params.image }}
          style={styles.image}
          resizeMode="contain"
        />
        <Text style={styles.title}>{params.title}</Text>
        <Text style={styles.price}>{params.price}</Text>
        <Text style={styles.coinsSaved}>{params.coinsSaved}</Text>
        <Text style={styles.sold}>{params.sold}</Text>
        <Text style={styles.rating}>
          ⭐ {params.rating} ({params.reviews} reviews)
        </Text>
        <Text style={styles.location}>{params.location}</Text>
        <Text style={styles.description}>{params.description}</Text>

        {/* Add to Cart Button */}
        <TouchableOpacity style={styles.button} onPress={handleAddToCart}>
          <Text style={styles.buttonText}>Add to Cart</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  image: {
    width: "100%",
    height: 250,
    borderRadius: 8,
    marginBottom: 15,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },
  price: {
    fontSize: 18,
    color: "#f96332",
    marginBottom: 5,
  },
  coinsSaved: {
    fontSize: 14,
    color: "green",
    marginBottom: 5,
  },
  sold: {
    fontSize: 14,
    color: "#888",
    marginBottom: 5,
  },
  rating: {
    fontSize: 14,
    color: "#555",
    marginBottom: 5,
  },
  location: {
    fontSize: 14,
    color: "#888",
    marginBottom: 10,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#f96332",
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
});
