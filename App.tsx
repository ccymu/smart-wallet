import { ExpoRoot } from 'expo-router';
import { Platform } from 'react-native';

// This is the entry point for the app
// It renders the Expo Router root component
export default function App() {
    const ctx = require.context('./app');

    return <ExpoRoot context={ctx} />;
}