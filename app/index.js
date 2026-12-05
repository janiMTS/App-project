// app/index.js - Main screen of the Campus Bites Cafe app
import { View, Text, FlatList, StyleSheet } from 'react-native';

// --- Menu data ---
// Each item has an id, name, price, and optional details
const menu = [
  { id: '1', name: 'Chicken Burger',   price: 350, details: 'Grilled chicken with sauce' },
  { id: '2', name: 'French Fries',     price: 120 },                           // no details
  { id: '3', name: 'Chicken Sandwich', price: 220, details: 'Served with ketchup' },
  { id: '4', name: 'Samosa',           price: 60 },                            // no details
  { id: '5', name: 'Cold Drink',       price: 100, details: '300ml chilled bottle' },
];

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      {/* Cafe heading */}
      <Text style={styles.heading}>Campus Bites Cafe</Text>

      {/* Item count — uses menu.length so it updates if the array changes */}
      <Text style={styles.count}>
        {menu.length > 0 ? `${menu.length} items on the menu` : '0 items on the menu'}
      </Text>

      {/* FlatList renders each menu item as a row */}
      <FlatList
        data={menu}                              // the array of items
        keyExtractor={(item) => item.id}         // unique key for each row
        renderItem={({ item }) => (
          // Simple text row for now — replaced by MenuCard in Q2
          <View style={styles.row}>
            <Text style={styles.itemName}>{item.name}</Text>
            <Text style={styles.itemPrice}>Rs. {item.price}</Text>
          </View>
        )}
        // Shown when the data array is empty
        ListEmptyComponent={
          <Text style={styles.emptyText}>No items found</Text>
        }
      />
    </View>
  );
}

// All styles defined with StyleSheet.create — no inline objects
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8F0',
    paddingHorizontal: 16,
    paddingTop: 16,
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
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    paddingHorizontal: 12,
    backgroundColor: '#fff',
    marginBottom: 6,
    borderRadius: 6,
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
    marginTop: 40,
    fontSize: 18,
    color: '#999',
  },
});
