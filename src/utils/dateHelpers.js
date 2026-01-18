/**
 * Date and Time Helper Functions
 * Utilities for formatting dates and times
 */

/**
 * Formats hour from timestamp to display format
 * @param {number} timestamp - Unix timestamp
 * @returns {string} Formatted hour (e.g., '14:00')
 */
export const formatHourTime = (timestamp) => {
    const date = new Date(timestamp * 1000);
    const hours = date.getHours();
    return `${hours}:00`;
};

/**
 * Gets day name from date
 * @param {Date|number} date - Date object or timestamp
 * @param {boolean} short - Whether to use short format (Mon vs Monday)
 * @returns {string} Day name
 */
export const getDayName = (date, short = true) => {
    const dateObj = date instanceof Date ? date : new Date(date * 1000);
    const options = { weekday: short ? 'short' : 'long' };
    return dateObj.toLocaleDateString('en-US', options);
};

/**
 * Formats date to readable string
 * @param {Date|number} date - Date object or timestamp
 * @param {string} format - Format type: 'full', 'short', 'medium'
 * @returns {string} Formatted date
 */
export const formatDate = (date, format = 'full') => {
    const dateObj = date instanceof Date ? date : new Date(date * 1000);

    switch (format) {
        case 'full':
            return dateObj.toDateString();
        case 'short':
            return dateObj.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
            });
        case 'medium':
            return dateObj.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
            });
        default:
            return dateObj.toDateString();
    }
};

/**
 * Gets relative day name (Today, Tomorrow, or day name)
 * @param {Date|number} date - Date object or timestamp
 * @returns {string} Relative day name
 */
export const getRelativeDayName = (date) => {
    const dateObj = date instanceof Date ? date : new Date(date * 1000);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    // Reset time parts for comparison
    const resetTime = (d) => {
        d.setHours(0, 0, 0, 0);
        return d;
    };

    const targetDate = resetTime(new Date(dateObj));
    const todayDate = resetTime(new Date(today));
    const tomorrowDate = resetTime(new Date(tomorrow));

    if (targetDate.getTime() === todayDate.getTime()) {
        return 'Today';
    } else if (targetDate.getTime() === tomorrowDate.getTime()) {
        return 'Tomorrow';
    } else {
        return getDayName(dateObj, true);
    }
};

/**
 * Gets current hour
 * @returns {number} Current hour (0-23)
 */
export const getCurrentHour = () => {
    return new Date().getHours();
};

/**
 * Checks if timestamp is today
 * @param {number} timestamp - Unix timestamp
 * @returns {boolean} True if timestamp is today
 */
export const isToday = (timestamp) => {
    const date = new Date(timestamp * 1000);
    const today = new Date();
    return (
        date.getDate() === today.getDate() &&
        date.getMonth() === today.getMonth() &&
        date.getFullYear() === today.getFullYear()
    );
};

/**
 * Formats time from Date object
 * @param {Date} date - Date object
 * @param {boolean} use24Hour - Use 24-hour format
 * @returns {string} Formatted time
 */
export const formatTime = (date, use24Hour = true) => {
    const hours = date.getHours();
    const minutes = date.getMinutes();

    if (use24Hour) {
        return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
    } else {
        const period = hours >= 12 ? 'PM' : 'AM';
        const displayHours = hours % 12 || 12;
        return `${displayHours}:${minutes.toString().padStart(2, '0')} ${period}`;
    }
};

export default {
    formatHourTime,
    getDayName,
    formatDate,
    getRelativeDayName,
    getCurrentHour,
    isToday,
    formatTime,
};
