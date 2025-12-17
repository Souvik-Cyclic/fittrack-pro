import AsyncStorage from '@react-native-async-storage/async-storage';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useState } from 'react';
import 'react-native-reanimated';

import { useColorScheme } from 'nativewind';

import './global.css';
import { FitnessProvider } from './src/context/FitnessContext';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const { colorScheme, setColorScheme } = useColorScheme();
  const [isColorSchemeLoaded, setIsColorSchemeLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const theme = await AsyncStorage.getItem('theme');
        if (theme === 'dark' || theme === 'light') {
          setColorScheme(theme);
        }
      } catch (e) {
        console.log('Error loading theme', e);
      } finally {
        setIsColorSchemeLoaded(true);
        SplashScreen.hideAsync();
      }
    })();
  }, []);

  useEffect(() => {
    if (isColorSchemeLoaded && colorScheme) {
      AsyncStorage.setItem('theme', colorScheme).catch((e) => {
          console.log('Error saving theme', e);
      });
    }
  }, [colorScheme, isColorSchemeLoaded]);

  return (
    <FitnessProvider>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="onboarding" options={{ title: 'Onboarding', headerShown: false }} />
          <Stack.Screen name="+not-found" />
        </Stack>
        <StatusBar style="auto" />
      </ThemeProvider>
    </FitnessProvider>
  );
}
