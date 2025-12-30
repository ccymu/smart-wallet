import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from 'nativewind';
import '../global.css';

const RootLayout = () => {
  const { colorScheme } = useColorScheme();

  return (
    <>
      <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="login" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="(modals)/add-transaction" options={{
          presentation: 'modal',
          headerShown: false
        }} />
        <Stack.Screen name="(modals)/add-account" options={{
          presentation: 'modal',
          headerShown: false
        }} />
        <Stack.Screen name="ai-analysis" options={{
          presentation: 'modal',
          headerShown: false
        }} />
      </Stack>
    </>
  );
};

export default RootLayout;