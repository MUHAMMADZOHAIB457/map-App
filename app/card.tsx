import React from "react";
import { View, Text, Image, FlatList, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import Header from "./header";
// import { useNavigation } from "@react-navigation/native";
import { Link } from "expo-router";


const cardsData = [
  {
    id: "1",
    title: "Original 6A Fast Charging Cable",
    price: "Rs. 109",
    coinsSaved: "Coins save Rs. 3",
    sold: "64 sold",
    rating: 4.5,
    reviews: 12,
    location: "Punjab",
    description: "High-quality fast charging cable compatible with all devices.",
    image: { uri: "https://cdn-icons-png.flaticon.com/512/3075/3075977.png" },
  },
  {
    id: "2",
    title: "Wireless Bluetooth Headphones",
    price: "Rs. 2,000",
    coinsSaved: "Coins save Rs. 60",
    sold: "29 sold",
    rating: 4.0,
    reviews: 5,
    location: "Karachi",
    description: "Comfortable wireless headphones with noise cancellation.",
    image: { uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4fyACl3iydx_JUfW76eMzDZeOIIxo8iRAgA&s" },
  },
  {
    id: "3",
    title: "Smart Fitness Band",
    price: "Rs. 1,299",
    coinsSaved: "Coins save Rs. 30",
    sold: "102 sold",
    rating: 4.8,
    reviews: 20,
    location: "Lahore",
    description: "Track your steps, heart rate, and calories with ease.",
    image: { uri: "https://images-cdn.ubuy.co.in/639e69d1d8e3177f85757243-v101-fitness-tracker-0-96-39-39-hd.jpg" },
  },
  {
    id: "4",
    title: "Portable Bluetooth Speaker",
    price: "Rs. 3,500",
    coinsSaved: "Coins save Rs. 100",
    sold: "58 sold",
    rating: 4.3,
    reviews: 14,
    location: "Islamabad",
    description: "Loud and clear portable speaker with deep bass.",
    image: { uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5DcYVkEPo_SQfSpdXp1EITx6JxsLh4PLI3A&s" },
  },
   {
    id: "5",
    title: "Wireless Earbuds",
    price: "Rs. 2,200",
    coinsSaved: "Coins save Rs. 80",
    sold: "120 sold",
    rating: 4.5,
    reviews: 40,
    location: "Karachi",
    description: "Compact earbuds with excellent sound quality and noise cancellation.",
    image: { uri: "https://pk.hellofaster.com/cdn/shop/files/FASTER-TG300-Gaming-Earbuds.png?v=1731491910" },
  },
  {
    id: "6",
    title: "Perfume",
    price: "Rs. 5,800",
    coinsSaved: "Coins save Rs. 200",
    sold: "75 sold",
    rating: 4.7,
    reviews: 60,
    location: "Lahore",
    description: "Track your fitness and notifications with this sleek smartwatch.",
    image: { uri: "https://blog.jpegmini.com/wp-content/uploads/2018/08/Bottle-Advertising-photography.jpg" },
  },
  {
    id: "7",
    title: "iphone 16 Pro-max",
    price: "Rs. 1,300",
    coinsSaved: "Coins save Rs. 50",
    sold: "200 sold",
    rating: 4.1,
    reviews: 25,
    location: "Islamabad",
    description: "High capacity power bank with fast charging support.",
    image: { uri: "https://www.pakmobizone.pk/wp-content/uploads/2024/09/Apple-iphone-16-Pro-Max-Natural-Titanium-1.png" },
  },
  {
    id: "8",
    title: "Cake",
    price: "Rs. 6,000",
    coinsSaved: "Coins save Rs. 300",
    sold: "90 sold",
    rating: 4.8,
    reviews: 85,
    location: "Faisalabad",
    description: "Experience immersive sound with active noise cancellation.",
    image: { uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3-RFJiil-f_b-t98xgIslcCMMFu95GnYjfw&s" },
  },
  {
    id: "9",
    title: "Shoes",
    price: "Rs. 3,800",
    coinsSaved: "Coins save Rs. 120",
    sold: "50 sold",
    rating: 4.4,
    reviews: 30,
    location: "Rawalpindi",
    description: "Compact speaker with deep bass and long battery life.",
    image: { uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTp7o94CQVxy3SWj7Mygbij-o8JZCvZmgChyw&s" },
  },
];

const StarRating = ({ rating }) => {
  return (
    <View style={{ flexDirection: "row" }}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Text key={star} style={{ color: star <= rating ? "#f1c40f" : "#ccc" }}>★</Text>
      ))}
    </View>
  );
};

const Card = ({ item }) => {
  return (
    <Link
      href={{
        pathname: "/product/[id]",
        params: {
          id: item.id,
          title: item.title,
          price: item.price,
          coinsSaved: item.coinsSaved,
          sold: item.sold,
          rating: item.rating,
          reviews: item.reviews,
          location: item.location,
          description: item.description,
          image: item.image.uri,
        },
      }}
      asChild
    >
      <TouchableOpacity>
        <View style={styles.card}>
          <Image source={item.image} style={styles.image} resizeMode="contain" />
          <Text numberOfLines={2} style={styles.title}>{item.title}</Text>
          <Text style={styles.price}>{item.price}</Text>
          <Text style={styles.coinsSaved}>{item.coinsSaved}</Text>
          <Text style={styles.sold}>{item.sold}</Text>
        </View>
      </TouchableOpacity>
    </Link>
  );
};
const CardList = () => {
  return (
    <ScrollView style={{ flex: 1 }}>
      <Header />
      <FlatList
        data={cardsData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <Card item={item} />}
        contentContainerStyle={{ paddingHorizontal: 10, paddingVertical: 15 }}
        horizontal
        showsHorizontalScrollIndicator={false}
      />
      <FlatList
        data={cardsData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <Card item={item} />}
        contentContainerStyle={{ paddingHorizontal: 10, paddingVertical: 15 }}
        horizontal
        showsHorizontalScrollIndicator={false}
      />
      <FlatList
        data={cardsData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <Card item={item} />}
        contentContainerStyle={{ paddingHorizontal: 10, paddingVertical: 15 }}
        horizontal
        showsHorizontalScrollIndicator={false}
      />
      <FlatList
        data={cardsData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <Card item={item} />}
        contentContainerStyle={{ paddingHorizontal: 10, paddingVertical: 15 }}
        horizontal
        showsHorizontalScrollIndicator={false}
      />
      <FlatList
        data={cardsData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <Card item={item} />}
        contentContainerStyle={{ paddingHorizontal: 10, paddingVertical: 15 }}
        horizontal
        showsHorizontalScrollIndicator={false}
      />
      <FlatList
        data={cardsData}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <Card item={item} />}
        contentContainerStyle={{ paddingHorizontal: 10, paddingVertical: 15 }}
        horizontal
        showsHorizontalScrollIndicator={false}
      />
    </ScrollView>
  );
};

export default CardList;

const styles = StyleSheet.create({
  card: {
    width: 200,
    height: 250, // 🔹 Fixed height taake sab same rahe
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 10,
    marginHorizontal: 8,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    justifyContent: "space-between", // content evenly space
  },
  image: {
    width: "100%",
    height: 120, // 🔹 Fixed image height
    borderRadius: 8,
    marginBottom: 8,
  },
  title: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    textAlign: "center",
    marginBottom: 4,
    height: 36, // 🔹 Fixed height for 2 lines of text
  },
  price: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#f96332",
    textAlign: "center",
    marginBottom: 2,
  },
  coinsSaved: {
    fontSize: 12,
    color: "green",
    textAlign: "center",
    marginBottom: 2,
  },
  sold: {
    fontSize: 12,
    color: "#888",
    textAlign: "center",
    marginBottom: 2,
  },
});
