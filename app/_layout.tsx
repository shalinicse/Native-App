import { Stack } from "expo-router";
import "./globals.css";
import { StatusBar } from "react-native";

export default function RootLayout() {
  return (
    <>
      {/* this will hide the battery percentage and other task bar items */}
      <StatusBar hidden={true} />{" "} 
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="movies/[id]" options={{ headerShown: true }} />
      </Stack>
    </>
  );
}
