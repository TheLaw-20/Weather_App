/**
 * Application Configuration
 * Centralized configuration for API endpoints, keys, and app settings
 */

import Constants from 'expo-constants';

export const config = {
  // Weather API Configuration
  weather: {
    apiKey: process.env.EXPO_PUBLIC_WEATHER_API_KEY || '80c50dccac3068611427c1fbe6ac7bff',
    baseUrl: process.env.EXPO_PUBLIC_WEATHER_API_BASE_URL || 'https://api.openweathermap.org/data/2.5',
    endpoints: {
      onecall: '/onecall',
      forecast: '/forecast',
    },
    units: 'metric', // 'metric', 'imperial', 'standard'
  },

  // Location Configuration
  location: {
    accuracy: 'low', // 'low', 'balanced', 'high', 'highest'
    defaultLocation: {
      latitude: -1.9403,
      longitude: 29.8739,
      name: 'Rwanda',
    },
  },

  // App Settings
  app: {
    name: 'Weather App',
    version: Constants.expoConfig?.version || '1.0.0',
    hourlyForecastCount: 12,
    dailyForecastCount: 7,
  },
};

export default config;
