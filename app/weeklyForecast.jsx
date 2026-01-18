/**
 * Weekly Forecast Screen
 * Displays 7-day weather forecast with detailed information
 */

import React from 'react';
import { StyleSheet, Text, View, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Header, ForecastCard, CurrentWeather, DailyForecastItem } from '../src/components';
import { useLocation } from '../src/hooks/useLocation';
import { useWeather } from '../src/hooks/useWeather';
import { getDayName, getRelativeDayName } from '../src/utils/dateHelpers';
import theme from '../src/constants/theme';

const WeeklyForecast = () => {
  const { location } = useLocation();
  const { daily, loading } = useWeather(location?.latitude, location?.longitude);

  const icons = {
    sunny: require('../assets/images/sunny.png'),
    rainy: require('../assets/images/rain.png'),
    humidity: require('../assets/images/mini-humidity.png'),
    wind: require('../assets/images/mini-wind.png'),
  };

  // Get tomorrow's forecast for the header card
  const tomorrowForecast = daily[1] || daily[0];

  if (loading || !tomorrowForecast) {
    return (
      <View style={styles.container}>
        <Text style={styles.loadingText}>Loading forecast...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* TOP CARD */}
        <View style={styles.miniCard}>
          <Header
            showBackButton
            centerContent={
              <View style={styles.dateRow}>
                <Ionicons name="calendar" size={20} color={theme.colors.text} />
                <Text style={styles.headerText}>7 days</Text>
              </View>
            }
          />

          {/* Tomorrow's Weather */}
          <ForecastCard
            date={getRelativeDayName(tomorrowForecast.date)}
            highTemp={tomorrowForecast.tempMax}
            lowTemp={tomorrowForecast.tempMin}
            condition={`${tomorrowForecast.condition} - ${tomorrowForecast.description}`}
            iconSource={icons.sunny}
          />

          {/* Additional Info */}
          <CurrentWeather
            windSpeed={tomorrowForecast.windSpeed}
            humidity={tomorrowForecast.humidity}
            chanceOfRain={tomorrowForecast.pop}
            icons={icons}
          />
        </View>

        {/* DAILY FORECAST LIST */}
        <ScrollView style={styles.footer} showsVerticalScrollIndicator={false}>
          <View style={styles.footerRow}>
            {daily.map((day, index) => (
              <DailyForecastItem
                key={index}
                day={getDayName(day.date, true)}
                icon={day.icon}
                condition={day.condition}
                highTemp={day.tempMax}
                lowTemp={day.tempMin}
              />
            ))}
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default WeeklyForecast;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  loadingText: {
    color: theme.colors.text,
    fontSize: theme.typography.fontSize.lg,
    textAlign: 'center',
    marginTop: theme.spacing['5xl'],
  },
  miniCard: {
    backgroundColor: theme.colors.cardBackground,
    borderBottomLeftRadius: theme.borderRadius['2xl'],
    borderBottomRightRadius: theme.borderRadius['2xl'],
    padding: theme.spacing.lg,
    paddingTop: theme.spacing.md,
    paddingBottom: theme.spacing.md,
    width: '100%',
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerText: {
    color: theme.colors.text,
    fontSize: theme.typography.fontSize['4xl'],
    fontWeight: theme.typography.fontWeight.medium,
    marginLeft: theme.spacing.xs,
  },
  footer: {
    flex: 1,
    padding: theme.spacing.lg,
  },
  footerRow: {
    paddingBottom: theme.spacing['2xl'],
  },
});