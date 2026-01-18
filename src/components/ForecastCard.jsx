/**
 * ForecastCard Component
 * Card displaying forecast summary with weather details
 */

import React from 'react';
import { StyleSheet, Text, View, Image } from 'react-native';
import theme from '../constants/theme';

const ForecastCard = ({
  date,
  highTemp,
  lowTemp,
  condition,
  iconSource
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.weather}>
        <Image source={iconSource} style={styles.weatherIcon} />
        <View style={styles.dayInfo}>
          <Text style={styles.weatherDate}>{date}</Text>
          <View style={styles.tempRow}>
            <Text style={styles.tempText}>{highTemp}</Text>
            <Text style={styles.degree}>/{lowTemp}</Text>
          </View>
          <Text style={styles.weatherStatus}>{condition}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: theme.spacing.lg,
  },
  weather: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    marginBottom: theme.spacing['2xl'],
    marginTop: theme.spacing['3xl'],
  },
  weatherIcon: {
    width: theme.layout.imageSize.xl,
    height: theme.layout.imageSize.xl,
  },
  dayInfo: {
    alignItems: 'center',
  },
  weatherDate: {
    color: theme.colors.text,
    fontSize: theme.typography.fontSize['5xl'],
    fontWeight: theme.typography.fontWeight.light,
  },
  tempRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tempText: {
    fontSize: theme.typography.fontSize['8xl'],
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text,
    marginBottom: -20,
  },
  degree: {
    fontSize: theme.typography.fontSize['6xl'],
    color: theme.colors.textFaded,
  },
  weatherStatus: {
    color: theme.colors.textTertiary,
    fontSize: theme.typography.fontSize.base,
    marginTop: theme.spacing.lg,
  },
});

export default ForecastCard;