/**
 * Home Screen
 * Main weather display screen with current conditions and hourly forecast
 */

import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, RefreshControl } from 'react-native';
import { useRouter } from 'expo-router';
import { Header, LoadingSkeleton, WeatherCard, HourlyForecast } from '../src/components';
import { useLocation } from '../src/hooks/useLocation';
import { useWeather } from '../src/hooks/useWeather';
import theme from '../src/constants/theme';

export default function Home() {
  const router = useRouter();
  const { location, locationName, loading: locationLoading } = useLocation();
  const {
    current,
    hourly,
    loading: weatherLoading,
    refreshing,
    refresh,
    getCurrentHourIndex
  } = useWeather(location?.latitude, location?.longitude);

  const [activeIndex, setActiveIndex] = useState(0);

  // Update active index when hourly data loads
  React.useEffect(() => {
    if (hourly.length > 0 && activeIndex === 0) {
      setActiveIndex(getCurrentHourIndex());
    }
  }, [hourly, getCurrentHourIndex]);

  const icons = {
    sunny: require('../assets/images/sunny.png'),
    rainy: require('../assets/images/rain.png'),
    humidity: require('../assets/images/mini-humidity.png'),
    wind: require('../assets/images/mini-wind.png'),
  };

  // Show loading state
  if (locationLoading || weatherLoading || !current) {
    return <LoadingSkeleton />;
  }

  return (
    <View style={styles.container}>
      {/* WEATHER CARD */}
      <View style={styles.card}>
        <Header
          title={locationName}
          leftIcon="menu"
          rightIcon="options"
        />

        <WeatherCard
          temperature={current.temp}
          condition={current.condition}
          date={current.date.toDateString()}
          location={locationName}
          iconSource={icons.sunny}
        />
      </View>

      {/* TODAY SECTION */}
      <View style={styles.today}>
        <Text style={styles.todayText}>Today</Text>
        <TouchableOpacity onPress={() => router.push('/weeklyForecast')}>
          <Text style={styles.daysText}>7 days →</Text>
        </TouchableOpacity>
      </View>

      {/* HOURLY FORECAST */}
      <HourlyForecast
        hourlyData={hourly}
        activeIndex={activeIndex}
        onSelectHour={setActiveIndex}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  card: {
    backgroundColor: theme.colors.cardBackground,
    padding: theme.spacing.lg,
    borderBottomLeftRadius: theme.borderRadius.xl,
    borderBottomRightRadius: theme.borderRadius.xl,
  },
  today: {
    padding: theme.spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  todayText: {
    color: theme.colors.text,
    fontSize: theme.typography.fontSize.xl,
  },
  daysText: {
    color: theme.colors.primary,
    fontSize: theme.typography.fontSize.base,
  },
});