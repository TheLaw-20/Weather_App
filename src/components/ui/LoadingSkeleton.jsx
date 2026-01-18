/**
 * LoadingSkeleton Component
 * Displays loading state with skeleton placeholders
 */

import React from 'react';
import { StyleSheet, View, Animated } from 'react-native';
import theme from '../../constants/theme';

const LoadingSkeleton = () => {
    return (
        <View style={styles.container}>
            <Animated.View style={styles.skeletonCard} />
            <Animated.View style={styles.skeletonRow} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
        padding: theme.spacing.lg,
    },
    skeletonCard: {
        height: 350,
        borderRadius: theme.borderRadius.xl,
        backgroundColor: theme.colors.skeletonBackground,
        marginBottom: theme.spacing.lg,
    },
    skeletonRow: {
        height: 100,
        borderRadius: theme.borderRadius.md,
        backgroundColor: theme.colors.skeletonBackground,
    },
});

export default LoadingSkeleton;
