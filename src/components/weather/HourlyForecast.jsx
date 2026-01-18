/**
 * HourlyForecast Component
 * Horizontal scrollable list of hourly weather forecasts
 */

import React, { useRef, useEffect } from 'react';
import {
    StyleSheet,
    Text,
    View,
    TouchableOpacity,
    ScrollView,
    Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../constants/theme';

const HourlyForecast = ({ hourlyData, activeIndex, onSelectHour }) => {
    const scrollRef = useRef(null);
    const scaleAnim = useRef([]);

    // Initialize scale animations
    useEffect(() => {
        scaleAnim.current = hourlyData.map(() => new Animated.Value(1));
    }, [hourlyData]);

    // Auto scroll to active hour
    useEffect(() => {
        if (!hourlyData.length) return;
        scrollRef.current?.scrollTo({
            x: activeIndex * 95,
            animated: true,
        });
    }, [activeIndex, hourlyData]);

    const handlePressHour = (index) => {
        // Reset all scales
        scaleAnim.current.forEach((anim) =>
            Animated.timing(anim, {
                toValue: 1,
                duration: 100,
                useNativeDriver: true,
            }).start()
        );

        // Scale up selected
        Animated.timing(scaleAnim.current[index], {
            toValue: 1.1,
            duration: 150,
            useNativeDriver: true,
        }).start();

        onSelectHour?.(index);
    };

    return (
        <ScrollView
            ref={scrollRef}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
        >
            {hourlyData.map((item, index) => (
                <TouchableOpacity key={index} onPress={() => handlePressHour(index)}>
                    <Animated.View
                        style={[
                            styles.hourCard,
                            {
                                backgroundColor:
                                    index === activeIndex
                                        ? theme.colors.primaryDark
                                        : theme.colors.primaryLight,
                                transform: scaleAnim.current[index]
                                    ? [{ scale: scaleAnim.current[index] }]
                                    : [],
                            },
                        ]}
                    >
                        <Text style={styles.hourTemp}>{item.temp}°</Text>
                        <Ionicons name={item.icon} size={36} color={theme.colors.text} />
                        <Text style={styles.hourTime}>{item.time}</Text>
                    </Animated.View>
                </TouchableOpacity>
            ))}
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    scrollContent: {
        paddingHorizontal: theme.spacing.sm,
    },
    hourCard: {
        width: theme.layout.hourCardWidth,
        paddingVertical: theme.layout.hourCardPadding,
        marginHorizontal: theme.layout.hourCardMargin,
        borderRadius: theme.layout.hourCardBorderRadius,
        alignItems: 'center',
    },
    hourTemp: {
        color: theme.colors.text,
        fontWeight: theme.typography.fontWeight.semibold,
    },
    hourTime: {
        color: theme.colors.textSecondary,
        marginTop: theme.spacing.xs,
    },
});

export default HourlyForecast;
