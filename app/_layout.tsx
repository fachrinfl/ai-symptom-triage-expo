import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import '../global.css';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { TriageProvider } from '@/features/triage/context/TriageContext';

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <TriageProvider>
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: '#F7FAFC' },
          }}
        >
          <Stack.Screen name="index" />
          <Stack.Screen name="basic-info" />
          <Stack.Screen name="questions" />
          <Stack.Screen name="result" />
        </Stack>
        <StatusBar style="auto" />
      </TriageProvider>
    </ThemeProvider>
  );
}
