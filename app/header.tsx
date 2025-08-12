import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TextInput,
  TouchableOpacity,
  FlatList,
} from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { Link } from "expo-router"; // <-- Expo Router 
import ocationFinder from "./locationfinder";

const CATEGORIES = ["Home", "Electronics", "Api", "Fitness", "Location"];
const CITIES = ["Punjab", "Karachi", "Lahore", "Islamabad", "Peshawar", "Quetta"];

interface HeaderProps {
  cartCount?: number;
}

const Header: React.FC<HeaderProps> = ({ cartCount = 3 }) => {
  const [selectedCity, setSelectedCity] = useState<string>("Punjab");
  const [showDropdown, setShowDropdown] = useState<boolean>(false);

  const handleSelectCity = (city: string) => {
    setSelectedCity(city);
    setShowDropdown(false);
  };

  return (
    <View>
      {/* Top bar */}
      <View style={styles.topBar}>
        <View style={styles.left}>
          <Image
            source={{
              uri: "https://rls.cartlow.com/wp-content/uploads/2021/02/RLS-Horizontal-01.png",
            }}
            style={styles.logo}
            resizeMode="contain"
          />
          <View>
            <Text style={styles.welcomeText}>Deliver to</Text>
            <TouchableOpacity
              style={styles.locationRow}
              onPress={() => setShowDropdown(!showDropdown)}
            >
              <Ionicons name="location-sharp" size={14} color="#1d1b1bff" />
              <Text style={styles.locationText}>{selectedCity}</Text>
              <Ionicons
                name={showDropdown ? "chevron-up" : "chevron-down"}
                size={16}
                color="#141414ff"
                style={{ marginLeft: 6 }}
              />
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity style={styles.cartButton} activeOpacity={0.8}>
          <MaterialCommunityIcons name="cart-outline" size={26} color="#131212ff" />
          {cartCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{cartCount}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* Dropdown */}
      {showDropdown && (
        <View style={styles.dropdown}>
          {CITIES.map((city) => (
            <TouchableOpacity
              key={city}
              style={styles.dropdownItem}
              onPress={() => handleSelectCity(city)}
            >
              <Text style={styles.dropdownText}>{city}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* Search Bar */}
      <View style={styles.searchWrap}>
        <Ionicons name="search-outline" size={20} color="#999" style={{ marginLeft: 10 }} />
        <TextInput
          placeholder="Search for products, brands and more"
          placeholderTextColor="#999"
          style={styles.searchInput}
        />
        <TouchableOpacity style={styles.voiceBtn} activeOpacity={0.7}>
          <Ionicons name="mic" size={18} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Promo */}
      <View style={styles.promoRow}>
        <View style={styles.promoBadge}>
          <Text style={styles.promoText}>FREE DELIVERY</Text>
        </View>
        <Text style={styles.promoSmall}>Up to 3 days</Text>
      </View>

      {/* Categories */}
      <View style={styles.categoryWrap}>
        <FlatList
          data={CATEGORIES}
          horizontal
          keyExtractor={(item) => item}
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => {
            if (item === "Api") {
              return (
                <Link href="/cardApi" asChild>
                  <TouchableOpacity style={styles.catItem} activeOpacity={0.8}>
                    <Text style={styles.catText}>{item}</Text>
                  </TouchableOpacity>
                </Link>
              );
            }
             if (item === "Location") {
              return (
                <Link href="/locationfinder" asChild>
                  <TouchableOpacity style={styles.catItem} activeOpacity={0.8}>
                    <Text style={styles.catText}>{item}</Text>
                  </TouchableOpacity>
                </Link>
              );
            }
            if (item === "Home") {
              return (
                <Link href="/card" asChild>
                  <TouchableOpacity style={styles.catItem} activeOpacity={0.8}>
                    <Text style={styles.catText}>{item}</Text>
                  </TouchableOpacity>
                </Link>
              );
            }
            return (
              <TouchableOpacity style={styles.catItem} activeOpacity={0.8}>
                <Text style={styles.catText}>{item}</Text>
              </TouchableOpacity>
            );
          }}
          contentContainerStyle={{ paddingHorizontal: 10 }}
        />
      </View>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  topBar: {
    backgroundColor: "#f7f1f2ff",
    paddingVertical: 12,
    paddingHorizontal: 12,
    flexDirection: "row",
    marginTop: 15,
    alignItems: "center",
    justifyContent: "space-between",
  },
  left: { flexDirection: "row", alignItems: "center" },
  logo: { width: 150, height: 44, marginRight: 10 },
  welcomeText: { color: "rgba(17, 16, 16, 0.9)", fontSize: 12 },
  locationRow: { flexDirection: "row", alignItems: "center", marginTop: 2 },
  locationText: { color: "#0e0d0dff", marginLeft: 6, fontWeight: "600" },
  cartButton: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  badge: {
    position: "absolute",
    top: -6,
    right: -6,
    backgroundColor: "#ff3b30",
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    paddingHorizontal: 5,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#fff",
  },
  badgeText: { color: "#fff", fontSize: 12, fontWeight: "700" },
  dropdown: {
    position: "absolute",
    top: 65,
    left: 70,
    backgroundColor: "#fff",
    borderRadius: 6,
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    zIndex: 100,
  },
  dropdownItem: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  dropdownText: {
    fontSize: 14,
    color: "#333",
  },
  searchWrap: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 12,
    marginTop: 16,
    backgroundColor: "#fff",
    borderRadius: 10,
    elevation: 3,
    paddingRight: 8,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
  },
  searchInput: {
    flex: 1,
    height: 44,
    paddingHorizontal: 8,
    fontSize: 14,
    color: "#222",
  },
  voiceBtn: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: "#f96332",
    alignItems: "center",
    justifyContent: "center",
  },
  promoRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingTop: 10,
  },
  promoBadge: {
    backgroundColor: "#fff6ee",
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 6,
    marginRight: 10,
  },
  promoText: { color: "#f96332", fontWeight: "700", fontSize: 12 },
  promoSmall: { color: "#777", fontSize: 12 },
  categoryWrap: {
    marginTop: 8,
    paddingVertical: 8,
    borderBottomColor: "#f0f0f0",
    borderBottomWidth: 1,
    backgroundColor: "#fff",
  },
  catItem: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: "#f7f7f7",
    borderRadius: 20,
    marginRight: 10,
  },
  catActive: { backgroundColor: "#f96332" },
  catText: { color: "#444", fontWeight: "600" },
  catTextActive: { color: "#fff" },
});
