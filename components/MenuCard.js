// components/MenuCard.js - Placeholder created in setup
// Full implementation comes in Q2
import { View, Text, StyleSheet } from 'react-native';

export default function MenuCard({ name, price, details }) {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.price}>Rs. {price}</Text>
      <Text style={styles.details}>
        {details ? details : 'No details yet'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    backgroundColor: '#fff',
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  price: {
    fontSize: 15,
    color: '#B5451B',
    marginTop: 4,
  },
  details: {
    fontSize: 13,
    color: '#777',
    marginTop: 4,
  },
});
