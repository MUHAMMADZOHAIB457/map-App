import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Image, StyleSheet } from 'react-native';
import Header from './header';

const CardApi = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // 500 products load karna
    fetch('https://dummyjson.com/products?limit=500')
      .then(res => res.json())
      .then(json => setProducts(json.products))
      .catch(err => console.error(err));
  }, []);

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.thumbnail }} style={styles.image} />
      <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
      <Text style={styles.price}>${item.price}</Text>
    </View>
  );

  return (
    <View style={{flex:1}}>
        <Header/>
    <View style={styles.container}>
      <FlatList
        data={products}
        renderItem={renderItem}
        keyExtractor={item => item.id.toString()}
        numColumns={2}
      />
    </View>
    </View>
  );
};

export default CardApi;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: '#f5f5f5'
  },
  card: {
    flex: 1,
    backgroundColor: '#fff',
    margin: 5,
    borderRadius: 8,
    padding: 10,
    alignItems: 'center',
    elevation: 3
  },
  image: {
    width: 100,
    height: 100,
    resizeMode: 'contain'
  },
  title: {
    fontSize: 14,
    fontWeight: 'bold',
    marginVertical: 5,
    textAlign: 'center'
  },
  price: {
    fontSize: 14,
    color: 'green'
  }
});
