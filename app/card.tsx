import React from "react";
import { View, Text, Image, FlatList, StyleSheet } from "react-native";

const cardsData = [
  {
    id: "1",
    title: "Original 6A Fast Charging Data Cable, Android Data Cable for All",
    price: "Rs. 109",
    coinsSaved: "Coins save Rs. 3",
    sold: "64 sold",
    rating: 4.5,
    reviews: 12,
    location: "Punjab",
    image: { uri: "https://cdn-icons-png.flaticon.com/512/3075/3075977.png" }, // ऑनलाइन इमेज URL
  },
  {
    id: "2",
    title: "FOR LIVE WITHOUT OTP LIMIED STOCK AVAILVLE",
    price: "Rs. 2,000",
    coinsSaved: "Coins save Rs. 60",
    sold: "29 sold",
    rating: 4.0,
    reviews: 5,
    location: "Punjab",
    image: { uri: "https://cdn-icons-png.flaticon.com/512/159/159469.png" }, // दूसरा ऑनलाइन URL
  },
];

// Header component
const Header = () => (
  <View style={styles.header}>
    <Image
      source={{
        uri: "https://www.google.com/imgres?q=cartlow&imgurl=https%3A%2F%2Fplay-lh.googleusercontent.com%2FJCz3SCvsnmPolOe6sgbLObC4qJAkgF8t_f8xwRRaZDO-D3g2eBgFAyJy48a9X7uMUQ&imgrefurl=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Dcom.cartlow.android&docid=EJ_3uaHz1pmRTM&tbnid=i1fT43joYkZDGM&vet=12ahUKEwiIwu6N-oKPAxXKVfEDHWH9AyoQM3oECBkQAA..i&w=512&h=512&hcb=2&ved=2ahUKEwiIwu6N-oKPAxXKVfEDHWH9AyoQM3oECBkQAA",
      }}
      style={styles.logo}
      resizeMode="contain"
    />
    <Text style={styles.headerTitle}>cartlow</Text>
  </View>
);

// Star component for rating (simplified)
const StarRating = ({ rating }) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    stars.push(
      <Text key={i} style={{ color: i <= rating ? "#f1c40f" : "#ccc" }}>
        ★
      </Text>
    );
  }
  return <View style={{ flexDirection: "row" }}>{stars}</View>;
};

const Card = ({ item }) => (
  <View style={styles.card}>
    <Image source={item.image} style={styles.image} resizeMode="contain" />
    <View style={styles.info}>
      <Text numberOfLines={2} style={styles.title}>
        {item.title}
      </Text>
      <View style={styles.priceRow}>
        <Text style={styles.price}>{item.price}</Text>
        <Text style={styles.coinsSaved}>{item.coinsSaved}</Text>
      </View>
      <View style={styles.soldRow}>
        <Text style={styles.sold}>{item.sold}</Text>
        <StarRating rating={item.rating} />
        <Text style={styles.reviews}>({item.reviews})</Text>
      </View>
      <Text style={styles.location}>{item.location}</Text>
    </View>
  </View>
);

const CardList = () => {
  return (
    <View style={{ flex: 1 }}>
      <Header />
      <FlatList
        data={cardsData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <Card item={item} />}
        contentContainerStyle={{ padding: 15 }}
      />
    </View>
  );
};

export default CardList;

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f96332",
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  logo: {
    width: 40,
    height: 40,
    marginRight: 10,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#fff",
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    marginBottom: 15,
    borderRadius: 12,
    padding: 10,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 10,
    marginRight: 12,
  },
  info: {
    flex: 1,
    justifyContent: "space-between",
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },
  price: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#f96332",
    marginRight: 10,
  },
  coinsSaved: {
    fontSize: 12,
    color: "green",
  },
  soldRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },
  sold: {
    fontSize: 12,
    color: "#888",
    marginRight: 10,
  },
  reviews: {
    fontSize: 12,
    color: "#888",
    marginLeft: 4,
  },
  location: {
    fontSize: 12,
    color: "#888",
    marginTop: 6,
  },
});
