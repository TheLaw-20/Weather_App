/**
 * DailyForecastItem Component
 * Single row item for daily weather forecast
 */

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../constants/theme';

const DailyForecastItem = ({ day, icon, condition, highTemp, lowTemp }) => {
    return (
        <View style={styles.container}>
            <Text style={styles.day}>{day}</Text>

            <View style={styles.conditionRow}>
                <Ionicons name={icon} size={theme.layout.iconSize.md} color={theme.colors.accent} />
                <Text style={styles.condition}>{condition}</Text>
            </View>

            <View style={styles.tempRow}>
                <Text style={styles.highTemp}>+{highTemp}</Text>
                <Text style={styles.lowTemp}>+{lowTemp}</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: theme.spacing.md,
    },
    day: {
        color: theme.colors.textLight,
        fontSize: theme.typography.fontSize.xl,
        fontWeight: theme.typography.fontWeight.semibold,
        width: 60,
    },
    conditionRow: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
        marginLeft: theme.spacing.md,
    },
    condition: {
        color: theme.colors.textDark,
        fontSize: theme.typography.fontSize.lg,
        fontWeight: theme.typography.fontWeight.medium,
        marginLeft: theme.spacing.md,
    },
    tempRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    highTemp: {
        color: theme.colors.text,
        fontSize: theme.typography.fontSize.lg,
        fontWeight: theme.typography.fontWeight.semibold,
    },
    lowTemp: {
        color: theme.colors.textDark,
        fontSize: theme.typography.fontSize.lg,
        fontWeight: theme.typography.fontWeight.medium,
        marginLeft: theme.spacing.md,
    },
});

export default DailyForecastItem;
