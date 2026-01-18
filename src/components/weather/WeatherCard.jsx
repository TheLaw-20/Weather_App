/**
 * WeatherCard Component
 * Main weather display card showing current conditions
 */

import React from 'react';
import { StyleSheet, Text, View, Image } from 'react-native';
import theme from '../../constants/theme';

const WeatherCard = ({ temperature, condition, date, location, iconSource }) => {
    return (
        <View style={styles.weather}>
            <Image source={iconSource} style={styles.weatherIcon} />
            <Text style={styles.tempText}>{temperature}°</Text>
            <Text style={styles.weatherText}>{condition}</Text>
            <Text style={styles.weatherDate}>{date}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    weather: {
        alignItems: 'center',
    },
    weatherIcon: {
        width: theme.layout.imageSize['2xl'],
        height: theme.layout.imageSize['2xl'],
    },
    tempText: {
        fontSize: theme.typography.fontSize['7xl'],
        color: theme.colors.text,
        fontWeight: theme.typography.fontWeight.semibold,
    },
    weatherText: {
        fontSize: theme.typography.fontSize['3xl'],
        color: theme.colors.text,
    },
    weatherDate: {
        color: theme.colors.textSecondary,
        marginTop: theme.spacing.xs,
    },
});

export default WeatherCard;
