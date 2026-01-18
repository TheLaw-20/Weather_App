/**
 * WeatherIcon Component
 * Displays weather icon (either image or Ionicon)
 */

import React from 'react';
import { Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../../constants/theme';

const WeatherIcon = ({
    condition,
    size = theme.layout.iconSize.lg,
    color = theme.colors.text,
    useImage = false,
    imageSource,
    style
}) => {
    if (useImage && imageSource) {
        return (
            <Image
                source={imageSource}
                style={[{ width: size, height: size }, style]}
                resizeMode="contain"
            />
        );
    }

    return (
        <Ionicons
            name={condition}
            size={size}
            color={color}
            style={style}
        />
    );
};

export default WeatherIcon;
