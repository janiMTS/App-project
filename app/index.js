// app/index.js
// Main screen: shows cafe name, item count, and menu in a FlatList using MenuCard
import { View, Text, FlatList, StyleSheet } from 'react-native';
import MenuCard from '../components/MenuCard'; // import our card component

// --- Menu data array ---
// Each item has id (string), name, price, and optional details
// Some items have details, some do not — required by the assignment
const menu = [
  { id: '1', name: 'Chicken Burger',   price: 350, details: 'Grilled chicken with sauce' },
  { id: '2', name: 'French Fries',     price: 120 },                 // no details
  { id: '3', name: 'Chicken Sandwich', price: 220, details: 'Served with ketchup' },
  { id: '4', name: 'Samosa',           price: 60 },                  // no details
  { id: '5', name: 'Cold Drink',       price: 100, details: '300ml chilled bottle' },
];

export default function HomeScreen() {
  return (
    <View style={styles.container}>

      {/* Cafe name heading */}
      <Text style={styles.heading}>Campus Bites Cafe</Text>

      {/* Item count — uses menu.length, never hardcoded */}
      <Text style={styles.count}>
        {menu.length} items on the menu
      </Text>

      {/* FlatList renders each item using the MenuCard component */}
      <FlatList
        data={menu}
        keyExtractor={(item) => item.id}   // id must be a string
        renderItem={({ item }) => (
          // MenuCard receives name, price, details as props
          // onPress is left empty here — wired up in Q3
          <MenuCard
            name={item.name}
            price={item.price}
            details={item.details}
          />
        )}
        ListEmptyComponent={
          // Shows only when data array is empty
          <Text style={styles.emptyText}>No items found</Text>
        }
        contentContainerStyle={styles.list}
      />

    </View>
  );
}

// All styles in StyleSheet.create — no inline objects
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
    marginBottom: 6,
  },
  count: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 16,
  },
  list: {
    paddingBottom: 20,  // space at the bottom so last card isn't cut off
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 60,
    fontSize: 20,
    color: '#999',
  },
});
