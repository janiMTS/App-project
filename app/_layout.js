// _layout.js - Root layout for Expo Router
// This file wraps every screen in the app folder
import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    // Stack navigator: shows screens one on top of another
    <Stack>
      <Stack.Screen
        name="index"
        options={{ title: 'Campus Bites Cafe' }} // title shown in the header
      />
    </Stack>
  );
}
