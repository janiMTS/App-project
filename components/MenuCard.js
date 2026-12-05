// components/MenuCard.js
// A reusable card component that shows one menu item.
// Props: name (string), price (number), details (string, optional), onPress (function, added in Q3)
import { View, Text, StyleSheet } from 'react-native';

export default function MenuCard({ name, price, details, onPress }) {
  // onPress is passed in from the screen (wired up fully in Q3)
  return (
    <View style={styles.card}>

      {/* Item name in bold */}
      <Text style={styles.name}>{name}</Text>

      {/* Price formatted as "Rs. 120" */}
      <Text style={styles.price}>Rs. {price}</Text>

      {/* Show details if passed, otherwise show fallback text */}
      <Text style={styles.details}>
        {details ? details : 'No details yet'}
      </Text>

    </View>
  );
}

// All styles in StyleSheet.create — no inline objects
const styles = StyleSheet.create({
  card: {
    borderWidth: 1,          // visible border around the card
    borderColor: '#C8A97E',  // warm brown border
    borderRadius: 10,        // rounded corners
    padding: 14,             // space inside the card
    marginBottom: 10,        // gap between cards
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',     // subtle shadow on Android/iOS
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  name: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#2C2C2C',
  },
  price: {
    fontSize: 15,
    color: '#B5451B',   // red-brown to match the theme
    marginTop: 5,
    fontWeight: '600',
  },
  details: {
    fontSize: 13,
    color: '#777',      // grey for less important info
    marginTop: 5,
    fontStyle: 'italic',
  },
});
