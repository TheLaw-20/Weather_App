/**
 * Weather Helper Functions
 * Utilities for weather data formatting and icon mapping
 */

/**
 * Maps weather condition to appropriate icon name
 * @param {string} condition - Weather condition from API (e.g., 'Clear', 'Clouds', 'Rain')
 * @returns {string} Ionicons icon name
 */
export const mapWeatherIcon = (condition) => {
    const iconMap = {
        Clear: 'sunny',
        Clouds: 'partly-sunny',
        Rain: 'rainy',
        Drizzle: 'rainy-outline',
        Thunderstorm: 'thunderstorm-outline',
        Snow: 'snow',
        Mist: 'cloud-outline',
        Smoke: 'cloud-outline',
        Haze: 'cloud-outline',
        Dust: 'cloud-outline',
        Fog: 'cloud-outline',
        Sand: 'cloud-outline',
        Ash: 'cloud-outline',
        Squall: 'cloud-outline',
        Tornado: 'cloud-outline',
    };

    return iconMap[condition] || 'cloud-outline';
};

/**
 * Formats temperature value
 * @param {number} temp - Temperature value
 * @param {boolean} includeUnit - Whether to include degree symbol
 * @returns {string} Formatted temperature
 */
export const formatTemperature = (temp, includeUnit = true) => {
    const rounded = Math.round(temp);
    return includeUnit ? `${rounded}°` : `${rounded}`;
};

/**
 * Gets weather description from condition
 * @param {string} condition - Weather condition
 * @returns {string} Human-readable description
 */
export const getWeatherDescription = (condition) => {
    const descriptions = {
        Clear: 'Clear Sky',
        Clouds: 'Cloudy',
        Rain: 'Rainy',
        Drizzle: 'Light Rain',
        Thunderstorm: 'Thunderstorm',
        Snow: 'Snowy',
        Mist: 'Misty',
        Smoke: 'Smoky',
        Haze: 'Hazy',
        Dust: 'Dusty',
        Fog: 'Foggy',
        Sand: 'Sandy',
        Ash: 'Volcanic Ash',
        Squall: 'Squall',
        Tornado: 'Tornado',
    };

    return descriptions[condition] || condition;
};

/**
 * Determines if it's daytime based on current hour
 * @param {number} hour - Hour in 24-hour format (0-23)
 * @returns {boolean} True if daytime (6am-6pm)
 */
export const isDaytime = (hour) => {
    return hour >= 6 && hour < 18;
};

/**
 * Gets appropriate weather icon based on condition and time
 * @param {string} condition - Weather condition
 * @param {number} hour - Hour in 24-hour format
 * @returns {string} Icon name
 */
export const getWeatherIconWithTime = (condition, hour) => {
    const baseIcon = mapWeatherIcon(condition);
    const isDay = isDaytime(hour);

    // Adjust icons for night time
    if (!isDay) {
        if (baseIcon === 'sunny') return 'moon';
        if (baseIcon === 'partly-sunny') return 'cloudy-night';
    }

    return baseIcon;
};

export default {
    mapWeatherIcon,
    formatTemperature,
    getWeatherDescription,
    isDaytime,
    getWeatherIconWithTime,
};
