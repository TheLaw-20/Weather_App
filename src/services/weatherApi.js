/**
 * Weather API Service
 * Handles all weather-related API calls to OpenWeatherMap
 */

import axios from 'axios';
import config from '../constants/config';

const { apiKey, baseUrl, units } = config.weather;

/**
 * Creates axios instance with base configuration
 */
const weatherApi = axios.create({
    baseURL: baseUrl,
    timeout: 10000,
    params: {
        appid: apiKey,
        units: units,
    },
});

/**
 * Fetches current weather and forecast data
 * Uses the free tier API endpoints
 * @param {number} lat - Latitude
 * @param {number} lon - Longitude
 * @returns {Promise<Object>} Weather data with current, hourly and daily forecasts
 * @throws {Error} If API call fails
 */
export const getCompleteWeather = async (lat, lon) => {
    try {
        // Fetch current weather
        const currentResponse = await weatherApi.get('/weather', {
            params: { lat, lon },
        });

        // Fetch 5-day forecast (includes hourly data)
        const forecastResponse = await weatherApi.get('/forecast', {
            params: { lat, lon },
        });

        // Transform to match expected format
        const current = {
            temp: currentResponse.data.main.temp,
            feels_like: currentResponse.data.main.feels_like,
            humidity: currentResponse.data.main.humidity,
            pressure: currentResponse.data.main.pressure,
            wind_speed: currentResponse.data.wind.speed,
            weather: [
                {
                    main: currentResponse.data.weather[0].main,
                    description: currentResponse.data.weather[0].description,
                },
            ],
            dt: currentResponse.data.dt,
            visibility: currentResponse.data.visibility,
            uvi: 0, // Not available in free tier
        };

        // Process hourly forecast (from 5-day/3-hour forecast)
        const hourly = forecastResponse.data.list.map((item) => ({
            dt: item.dt,
            temp: item.main.temp,
            feels_like: item.main.feels_like,
            humidity: item.main.humidity,
            wind_speed: item.wind.speed,
            weather: [
                {
                    main: item.weather[0].main,
                    description: item.weather[0].description,
                },
            ],
            pop: item.pop || 0, // Probability of precipitation
        }));

        // Process daily forecast (group by day)
        const dailyMap = new Map();
        forecastResponse.data.list.forEach((item) => {
            const date = new Date(item.dt * 1000);
            const dateKey = date.toDateString();

            if (!dailyMap.has(dateKey)) {
                dailyMap.set(dateKey, {
                    dt: item.dt,
                    temps: [],
                    humidity: [],
                    wind_speed: [],
                    weather: item.weather[0],
                    pop: item.pop || 0,
                });
            }

            const dayData = dailyMap.get(dateKey);
            dayData.temps.push(item.main.temp);
            dayData.humidity.push(item.main.humidity);
            dayData.wind_speed.push(item.wind.speed);
            dayData.pop = Math.max(dayData.pop, item.pop || 0);
        });

        // Convert daily map to array with min/max temps
        const daily = Array.from(dailyMap.values()).map((day) => ({
            dt: day.dt,
            temp: {
                min: Math.min(...day.temps),
                max: Math.max(...day.temps),
                day: day.temps.reduce((a, b) => a + b, 0) / day.temps.length,
                night: day.temps[day.temps.length - 1] || day.temps[0],
            },
            humidity: day.humidity.reduce((a, b) => a + b, 0) / day.humidity.length,
            wind_speed: day.wind_speed.reduce((a, b) => a + b, 0) / day.wind_speed.length,
            weather: [day.weather],
            pop: day.pop,
            uvi: 0, // Not available in free tier
        }));

        return {
            current,
            hourly,
            daily,
        };
    } catch (error) {
        console.error('Error fetching complete weather:', error.response?.data || error.message);
        console.error('Error details:', {
            status: error.response?.status,
            statusText: error.response?.statusText,
            url: error.config?.url,
        });
        throw new Error('Failed to fetch weather data');
    }
};

/**
 * Fetches hourly weather forecast
 * @param {number} lat - Latitude
 * @param {number} lon - Longitude
 * @returns {Promise<Object>} Weather data with current and hourly forecasts
 * @throws {Error} If API call fails
 */
export const getHourlyWeather = async (lat, lon) => {
    const data = await getCompleteWeather(lat, lon);
    return {
        current: data.current,
        hourly: data.hourly,
    };
};

/**
 * Fetches daily weather forecast (7 days)
 * @param {number} lat - Latitude
 * @param {number} lon - Longitude
 * @returns {Promise<Object>} Weather data with current and daily forecasts
 * @throws {Error} If API call fails
 */
export const getDailyWeather = async (lat, lon) => {
    const data = await getCompleteWeather(lat, lon);
    return {
        current: data.current,
        daily: data.daily,
    };
};

/**
 * Fetches weather by city name
 * @param {string} cityName - City name
 * @returns {Promise<Object>} Weather data for the city
 * @throws {Error} If API call fails
 */
export const getWeatherByCity = async (cityName) => {
    try {
        // First get coordinates for the city
        const geoResponse = await weatherApi.get('/weather', {
            params: {
                q: cityName,
            },
        });

        const { lat, lon } = geoResponse.data.coord;

        // Then get complete weather data
        return await getCompleteWeather(lat, lon);
    } catch (error) {
        console.error('Error fetching weather by city:', error.message);
        throw new Error(`Failed to fetch weather for ${cityName}`);
    }
};

export default {
    getHourlyWeather,
    getDailyWeather,
    getCompleteWeather,
    getWeatherByCity,
};
