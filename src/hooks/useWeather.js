/**
 * useWeather Hook
 * Custom hook for fetching and managing weather data
 */

import { useState, useEffect, useCallback } from 'react';
import { getCompleteWeather } from '../services/weatherApi';
import { mapWeatherIcon, formatTemperature } from '../utils/weatherHelpers';
import { formatHourTime, getCurrentHour } from '../utils/dateHelpers';
import config from '../constants/config';

export const useWeather = (latitude, longitude) => {
    const [current, setCurrent] = useState(null);
    const [hourly, setHourly] = useState([]);
    const [daily, setDaily] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState(null);

    /**
     * Fetches weather data from API
     */
    const fetchWeather = useCallback(async (isRefreshing = false) => {
        if (!latitude || !longitude) {
            setLoading(false);
            return;
        }

        try {
            if (isRefreshing) {
                setRefreshing(true);
            } else {
                setLoading(true);
            }
            setError(null);

            // Fetch complete weather data
            const data = await getCompleteWeather(latitude, longitude);

            // Process current weather
            const currentWeather = {
                temp: Math.round(data.current.temp),
                feelsLike: Math.round(data.current.feels_like),
                condition: data.current.weather[0].main,
                description: data.current.weather[0].description,
                icon: mapWeatherIcon(data.current.weather[0].main),
                humidity: data.current.humidity,
                windSpeed: data.current.wind_speed,
                pressure: data.current.pressure,
                uvIndex: data.current.uvi,
                visibility: data.current.visibility,
                date: new Date(data.current.dt * 1000),
                timestamp: data.current.dt,
            };

            setCurrent(currentWeather);

            // Process hourly forecast
            const hourlyCount = config.app.hourlyForecastCount || 12;
            const hourlyForecast = data.hourly.slice(0, hourlyCount).map((h) => ({
                time: formatHourTime(h.dt),
                temp: Math.round(h.temp),
                feelsLike: Math.round(h.feels_like),
                condition: h.weather[0].main,
                icon: mapWeatherIcon(h.weather[0].main),
                timestamp: h.dt,
                humidity: h.humidity,
                windSpeed: h.wind_speed,
                pop: Math.round(h.pop * 100), // Probability of precipitation
            }));

            setHourly(hourlyForecast);

            // Process daily forecast
            const dailyCount = config.app.dailyForecastCount || 7;
            const dailyForecast = data.daily.slice(0, dailyCount).map((d) => ({
                date: new Date(d.dt * 1000),
                timestamp: d.dt,
                tempMax: Math.round(d.temp.max),
                tempMin: Math.round(d.temp.min),
                tempDay: Math.round(d.temp.day),
                tempNight: Math.round(d.temp.night),
                condition: d.weather[0].main,
                description: d.weather[0].description,
                icon: mapWeatherIcon(d.weather[0].main),
                humidity: d.humidity,
                windSpeed: d.wind_speed,
                pop: Math.round(d.pop * 100), // Probability of precipitation
                uvIndex: d.uvi,
            }));

            setDaily(dailyForecast);

        } catch (err) {
            console.error('Weather fetch error:', err);
            setError(err.message || 'Failed to fetch weather data');
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, [latitude, longitude]);

    /**
     * Refresh weather data
     */
    const refresh = useCallback(() => {
        fetchWeather(true);
    }, [fetchWeather]);

    /**
     * Get current hour index in hourly forecast
     */
    const getCurrentHourIndex = useCallback(() => {
        const now = getCurrentHour();
        const index = hourly.findIndex((h) => parseInt(h.time) === now);
        return index >= 0 ? index : 0;
    }, [hourly]);

    // Fetch weather when coordinates change
    useEffect(() => {
        if (latitude && longitude) {
            fetchWeather();
        }
    }, [latitude, longitude, fetchWeather]);

    return {
        current,
        hourly,
        daily,
        loading,
        refreshing,
        error,
        refresh,
        getCurrentHourIndex,
    };
};

export default useWeather;
