import React, { useState, useEffect } from "react";
import { Ionicons } from '@expo/vector-icons';
import { View, Text, Button, ActivityIndicator, StyleSheet, TextInput, TouchableOpacity, Keyboard, FlatList } from "react-native";
import * as Location from "expo-location";
import { db } from "../firebase";  
import { doc, setDoc, getDoc } from "firebase/firestore";
import { Link } from "expo-router";
import { HoverEffect } from "react-native-gesture-handler";
import { Background } from "@react-navigation/elements";

export default function LocationFinder() {
  const [area, setArea] = useState("");
  const [location, setLocation] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [fetchingSuggestions, setFetchingSuggestions] = useState(false);

  // Save location with duplicate check
  const saveLocationToFirestore = async (location) => {
    if (!location) return;

    const docRef = doc(db, "locations", location.displayName); 

    try {
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        console.log("Location already exists in Firestore:", location.displayName);
        // Optional: update timestamp or ignore
        await setDoc(docRef, {
          timestamp: new Date(),
        }, { merge: true });
      } else {
        // New document save
        await setDoc(docRef, {
          area: location.displayName,
          latitude: location.latitude,
          longitude: location.longitude,
          timestamp: new Date(),
        });
        alert("Location saved to Firestore!");
      }
    } catch (error) {
      console.error("Error saving location: ", error);
      alert("Failed to save location.");
    }
  };

  const onSelectSuggestion = (item) => {
    const loc = {
      latitude: parseFloat(item.lat),
      longitude: parseFloat(item.lon),
      displayName: item.displayName,
    };
    setArea(item.displayName);
    setSuggestions([]);
    setLocation(loc);
    Keyboard.dismiss();

    saveLocationToFirestore(loc);
  };

  // Fetch suggestions on typing (optional feature, if you want autocomplete)
  useEffect(() => {
    if (area.length < 3) {
      setSuggestions([]);
      return;
    }

    const fetchSuggestions = async () => {
      setFetchingSuggestions(true);
      try {
        const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(area)}&limit=5`;
        const response = await fetch(url, {
          headers: {
            "User-Agent": "ReactNativeApp/1.0 (email@example.com)",
            "Accept-Language": "en"
          }
        });
        const data = await response.json();
        const formatted = data.map(item => ({
          id: item.place_id,
          lat: item.lat,
          lon: item.lon,
          displayName: item.display_name,
        }));
        setSuggestions(formatted);
      } catch (error) {
        console.log("Error fetching suggestions:", error);
      }
      setFetchingSuggestions(false);
    };

    fetchSuggestions();

  }, [area]);

  const getCoordinatesByArea = async () => {
    if (!area.trim()) {
      setErrorMsg("Please enter an area name");
      setLocation(null);
      return;
    }

    setLoading(true);
    setErrorMsg(null);
    setLocation(null);
    setSuggestions([]);
    Keyboard.dismiss();

    try {
      const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
        area
      )}&limit=1`;
      const response = await fetch(url, {
        headers: { 
          "User-Agent": "ReactNativeApp/1.0 (email@example.com)",
          "Accept-Language": "en"
        },
      });
      const data = await response.json();

      if (data.length > 0) {
        const place = data[0];
        const loc = {
          latitude: parseFloat(place.lat),
          longitude: parseFloat(place.lon),
          displayName: place.display_name,
        };
        setLocation(loc);
        saveLocationToFirestore(loc);
      } else {
        setErrorMsg("Location not found. Try another area name.");
      }
    } catch (error) {
      setErrorMsg("Error fetching location. Please try again.");
    }

    setLoading(false);
  };

  const getCurrentLocation = async () => {
    setLoading(true);
    setErrorMsg(null);
    setLocation(null);
    setSuggestions([]);

    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      setErrorMsg("Permission to access location was denied");
      setLoading(false);
      return;
    }

    try {
      let loc = await Location.getCurrentPositionAsync({});
      const locationObj = {
        latitude: loc.coords.latitude,
        longitude: loc.coords.longitude,
        displayName: "Current Location",
      };
      setLocation(locationObj);
      saveLocationToFirestore(locationObj);
    } catch (error) {
      setErrorMsg("Could not get current location.");
    }

    setLoading(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Find Latitude & Longitude</Text>

      <View style={styles.inputWrapper}>
        <TextInput
          style={styles.input}
          placeholder="Enter area name"
          value={area}
          onChangeText={setArea}
          autoCorrect={false}
        />
        {area.length > 0 && (
          <TouchableOpacity onPress={() => setArea("")} style={styles.clearIcon}>
            <Ionicons name="close-circle" size={22} color="#888" />
          </TouchableOpacity>
        )}
       
      </View>

      {fetchingSuggestions && <ActivityIndicator size="small" color="#4a90e2" />}
      {suggestions.length > 0 && (
        <FlatList
          data={suggestions}
          keyExtractor={(item) => item.id.toString()}
          style={styles.suggestionsList}
          keyboardShouldPersistTaps="handled"
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => onSelectSuggestion(item)}
              style={styles.suggestionItem}
            >
              <Text numberOfLines={1}>{item.displayName}</Text>
            </TouchableOpacity>
          )}
        />
      )}

      <View style={styles.buttonsRow}>
        <View style={styles.buttonWrapper}>
          <Button
            title="Find Location by Area"
            onPress={getCoordinatesByArea}
            color="#4a90e2"
          />
        </View>
        <View style={styles.buttonWrapper}>
          <Button
            title="Find Current Location"
            onPress={getCurrentLocation}
            color="#28a745"
          />
        </View>
      
      </View>
  <TouchableOpacity style={styles.linkButton}>
  <Link href="/card" asChild>
    <Text style={styles.linkText}>Go to Card</Text>
  </Link>
</TouchableOpacity>

      <View style={styles.locationBox}>
        {loading ? (
          <ActivityIndicator size="large" color="#4a90e2" />
        ) : errorMsg ? (
          <Text style={styles.errorText}>{errorMsg}</Text>
        ) : location ? (
          <>
            <Text style={styles.locationText}>
              Area: <Text style={styles.bold}>{location.displayName}</Text>
            </Text>
            <Text style={styles.locationText}>
              Latitude:{" "}
              <Text style={styles.bold}>{location.latitude.toFixed(6)}</Text>
            </Text>
            <Text style={styles.locationText}>
              Longitude:{" "}
              <Text style={styles.bold}>{location.longitude.toFixed(6)}</Text>
            </Text>
          </>
        ) : (
          <Text style={styles.infoText}>
            Enter an area or use current location to get coordinates
          </Text>
        )}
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
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 25,
    textAlign: "center",
    color: "#333",
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
    backgroundColor: "#fff",
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginBottom: 10,
  },
  input: {
    flex: 1,
    fontSize: 18,
    paddingVertical: 10,
  },
  clearIcon: {
    padding: 4,
  },
  suggestionsList: {
    maxHeight: 150,
    backgroundColor: "#fff",
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#ccc",
  },
  suggestionItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  buttonsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  buttonWrapper: {
    flex: 1,
    marginHorizontal: 5,
  },
  locationBox: {
    width: "100%",
    minHeight: 140,
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    marginTop:15,
  },
  locationText: {
    fontSize: 18,
    marginVertical: 6,
    color: "#444",
    textAlign: "center",
  },
  bold: {
    fontWeight: "bold",
    color: "#000",
  },
  infoText: {
    fontSize: 16,
    color: "#888",
    textAlign: "center",
  },
  errorText: {
    fontSize: 16,
    color: "red",
    textAlign: "center",
  },
  linkWrapper: {
  alignItems: "center",
  marginBottom:10,
},

linkButton: {
  backgroundColor: "#4a90e2",
  paddingVertical: 12,
  paddingHorizontal: 25,
  borderRadius: 25,
  color: "#fff",
  fontWeight: "bold",
  fontSize: 18,
  textAlign: "center",
  overflow: "hidden",
  elevation: 3,
  shadowColor: "#000",
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.25,
  shadowRadius: 3.84,
},

});
