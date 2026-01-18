/**
 * Design System Theme
 * Centralized design tokens for colors, typography, spacing, and more
 */

export const colors = {
    // Primary Colors
    primary: '#0077fe',
    primaryDark: '#005fd1',
    primaryLight: '#0077fe26',

    // Background Colors
    background: '#000',
    cardBackground: '#0077fe',
    skeletonBackground: '#1c1c1c',

    // Text Colors
    text: '#ffffff',
    textSecondary: '#ffffffaa',
    textTertiary: '#ffffffa2',
    textMuted: '#ffffffad',
    textDark: '#ffffffbb',
    textLight: '#ffffffb5',
    textFaded: '#ffffff8c',

    // Accent Colors
    accent: '#e0cf13ff',
    success: '#4caf50',
    warning: '#ff9800',
    error: '#f44336',

    // Transparent
    transparent: 'transparent',
};

export const typography = {
    // Font Sizes
    fontSize: {
        xs: 12,
        sm: 14,
        base: 16,
        lg: 18,
        xl: 20,
        '2xl': 22,
        '3xl': 26,
        '4xl': 28,
        '5xl': 35,
        '6xl': 40,
        '7xl': 90,
        '8xl': 100,
    },

    // Font Weights
    fontWeight: {
        light: '300',
        regular: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
    },
};

export const spacing = {
    xs: 4,
    sm: 8,
    md: 12,
    base: 16,
    lg: 20,
    xl: 24,
    '2xl': 32,
    '3xl': 40,
    '4xl': 48,
    '5xl': 64,
};

export const borderRadius = {
    sm: 10,
    md: 20,
    lg: 30,
    xl: 40,
    '2xl': 50,
    full: 9999,
};

export const shadows = {
    sm: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    md: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
        elevation: 4,
    },
    lg: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.2,
        shadowRadius: 16,
        elevation: 8,
    },
};

export const layout = {
    // Container
    containerPadding: spacing.lg,

    // Weather Card
    weatherCardPadding: spacing.lg,
    weatherCardBorderRadius: borderRadius.xl,

    // Hour Card
    hourCardWidth: 80,
    hourCardPadding: 15,
    hourCardMargin: 6,
    hourCardBorderRadius: borderRadius.md,

    // Icon Sizes
    iconSize: {
        sm: 20,
        md: 34,
        lg: 40,
        xl: 60,
    },

    // Image Sizes
    imageSize: {
        sm: 40,
        md: 50,
        lg: 60,
        xl: 180,
        '2xl': 260,
    },
};

// Export complete theme object
export const theme = {
    colors,
    typography,
    spacing,
    borderRadius,
    shadows,
    layout,
};

export default theme;
