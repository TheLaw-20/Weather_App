/**
 * Header Component
 * Reusable header with navigation and title
 */

import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import theme from '../../constants/theme';

const Header = ({
    title,
    leftIcon,
    rightIcon,
    showBackButton = false,
    onLeftPress,
    onRightPress,
    centerContent,
}) => {
    const router = useRouter();

    const handleLeftPress = () => {
        if (onLeftPress) {
            onLeftPress();
        } else if (showBackButton) {
            router.back();
        }
    };

    const handleRightPress = () => {
        if (onRightPress) {
            onRightPress();
        }
    };

    // Determine if we should show left icon
    const showLeftIcon = showBackButton || leftIcon;

    return (
        <View style={styles.container}>
            {showLeftIcon ? (
                <TouchableOpacity onPress={handleLeftPress} style={styles.iconButton}>
                    <Ionicons
                        name={showBackButton ? 'chevron-back' : leftIcon}
                        size={theme.layout.iconSize.lg}
                        color={theme.colors.text}
                    />
                </TouchableOpacity>
            ) : (
                <View style={styles.iconButton} />
            )}

            {centerContent ? (
                centerContent
            ) : (
                <Text style={styles.title}>{title}</Text>
            )}

            {rightIcon ? (
                <TouchableOpacity onPress={handleRightPress} style={styles.iconButton}>
                    <Ionicons
                        name={rightIcon}
                        size={theme.layout.iconSize.lg}
                        color={theme.colors.text}
                    />
                </TouchableOpacity>
            ) : (
                <View style={styles.iconButton} />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: theme.spacing.md,
    },
    iconButton: {
        padding: theme.spacing.xs,
    },
    title: {
        color: theme.colors.text,
        fontSize: theme.typography.fontSize['2xl'],
        fontWeight: theme.typography.fontWeight.medium,
    },
});

export default Header;
