import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import Header from "./header";
import { useRouter } from "expo-router";

export default function LocationFinder() {
  const router = useRouter();

  return (
    <View style={{ flex: 1 }}>
      <Header />
      <View style={styles.container}>
        <Text style={styles.title}>Fine location Latitude and Longitude Press Location Icon</Text>
        <Text style={styles.infoText}>
          Location-related features have been removed from this screen.
        </Text>

        <TouchableOpacity
          style={styles.linkButton}
          onPress={() => router.push("/card")} // Navigate to /card page
        >
          <Text style={styles.linkText}>Go to Card</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f2f6fc",
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 15,
    color: "#333",
    textAlign: "center",
  },
  infoText: {
    fontSize: 16,
    color: "#666",
    marginBottom: 20,
    textAlign: "center",
  },
  linkButton: {
    backgroundColor: "#4a90e2",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 25,
  },
  linkText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
    textAlign: "center",
  },
});
