// app/index.js
// Main screen: shows the cafe name and all menu items in a FlatList
import { View, Text, FlatList, StyleSheet } from 'react-native';

// --- Menu data array ---
// Each item has id (string), name, price, and optional details
const menu = [
  { id: '1', name: 'Chicken Burger',   price: 350, details: 'Grilled chicken with sauce' },
  { id: '2', name: 'French Fries',     price: 120 },
  { id: '3', name: 'Chicken Sandwich', price: 220, details: 'Served with ketchup' },
  { id: '4', name: 'Samosa',           price: 60 },
  { id: '5', name: 'Cold Drink',       price: 100, details: '300ml chilled bottle' },
];

export default function HomeScreen() {
  return (
    <View style={styles.container}>

      {/* Cafe name heading */}
      <Text style={styles.heading}>Campus Bites Cafe</Text>

      {/* Item count — menu.length gives the number automatically */}
      <Text style={styles.count}>
        {menu.length} items on the menu
      </Text>

      {/* FlatList renders the menu array as a scrollable list */}
      <FlatList
        data={menu}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={styles.itemName}>{item.name}</Text>
            <Text style={styles.itemPrice}>Rs. {item.price}</Text>
          </View>
        )}
        ListEmptyComponent={
          // This text shows only when menu array is empty
          <Text style={styles.emptyText}>No items found</Text>
        }
      />

    </View>
  );
}

// All styles use StyleSheet.create — no inline style objects allowed
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8F0',
    paddingHorizontal: 16,
    paddingTop: 50,
  },
  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#B5451B',
    textAlign: 'center',
    marginBottom: 8,
  },
  count: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 14,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 14,
    backgroundColor: '#fff',
    marginBottom: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  itemName: {
    fontSize: 16,
    color: '#333',
  },
  itemPrice: {
    fontSize: 16,
    color: '#B5451B',
    fontWeight: '600',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 60,
    fontSize: 20,
    color: '#999',
  },
});
