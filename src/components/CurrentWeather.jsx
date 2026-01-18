/**
 * CurrentWeather Component
 * Displays detailed current weather information
 */

import React from 'react';
import { StyleSheet, Text, View, Image } from 'react-native';
import theme from '../constants/theme';

const CurrentWeather = ({
  humidity,
  windSpeed,
  chanceOfRain,
  icons
}) => {
  return (
    <View style={styles.infoRow}>
      <View style={styles.info}>
        <Image source={icons.wind} style={styles.icon} />
        <Text style={styles.infoUpdate}>{Math.round(windSpeed)} km/h</Text>
        <Text style={styles.infoText}>Wind</Text>
      </View>

      <View style={styles.info}>
        <Image source={icons.humidity} style={[styles.icon, { width: 40 }]} />
        <Text style={styles.infoUpdate}>{humidity}%</Text>
        <Text style={styles.infoText}>Humidity</Text>
      </View>

      <View style={styles.info}>
        <Image source={icons.rainy} style={styles.icon} />
        <Text style={styles.infoUpdate}>{chanceOfRain}%</Text>
        <Text style={styles.infoText}>Chance of rain</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.lg,
    marginTop: theme.spacing['5xl'],
  },
  info: {
    alignItems: 'center',
  },
  icon: {
    width: 50,
    height: 50,
  },
  infoText: {
    color: theme.colors.textMuted,
    fontSize: theme.typography.fontSize.base,
    marginTop: theme.spacing.xs,
  },
  infoUpdate: {
    color: theme.colors.text,
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.semibold,
    marginTop: theme.spacing.xs,
  },
});

export default CurrentWeather;