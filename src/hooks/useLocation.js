/**
 * useLocation Hook
 * Custom hook for handling location permissions and fetching user coordinates
 */

import { useState, useEffect } from 'react';
import * as Location from 'expo-location';
import config from '../constants/config';

export const useLocation = () => {
    const [location, setLocation] = useState(null);
    const [locationName, setLocationName] = useState(config.location.defaultLocation.name);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [permissionStatus, setPermissionStatus] = useState(null);

    /**
     * Requests location permission from user
     */
    const requestPermission = async () => {
        try {
            const { status } = await Location.requestForegroundPermissionsAsync();
            setPermissionStatus(status);
            return status === 'granted';
        } catch (err) {
            setError('Failed to request location permission');
            return false;
        }
    };

    /**
     * Gets current location coordinates
     */
    const getCurrentLocation = async () => {
        try {
            setLoading(true);
            setError(null);

            // Check/request permission
            const hasPermission = await requestPermission();

            if (!hasPermission) {
                // Use default location if permission denied
                setLocation({
                    latitude: config.location.defaultLocation.latitude,
                    longitude: config.location.defaultLocation.longitude,
                });
                setLocationName(config.location.defaultLocation.name);
                setLoading(false);
                return;
            }

            // Get current position
            const accuracyMap = {
                low: Location.Accuracy.Low,
                balanced: Location.Accuracy.Balanced,
                high: Location.Accuracy.High,
                highest: Location.Accuracy.Highest,
            };

            const position = await Location.getCurrentPositionAsync({
                accuracy: accuracyMap[config.location.accuracy] || Location.Accuracy.Low,
            });

            const coords = {
                latitude: position.coords.latitude,
                longitude: position.coords.longitude,
            };

            setLocation(coords);

            // Try to get location name
            try {
                const [address] = await Location.reverseGeocodeAsync(coords);
                if (address) {
                    const name = address.city || address.region || address.country || 'Unknown';
                    setLocationName(name);
                }
            } catch (geocodeError) {
                console.log('Geocoding failed:', geocodeError.message);
                // Keep default location name
            }

            setLoading(false);
        } catch (err) {
            console.error('Location error:', err);
            setError(err.message);

            // Fallback to default location
            setLocation({
                latitude: config.location.defaultLocation.latitude,
                longitude: config.location.defaultLocation.longitude,
            });
            setLocationName(config.location.defaultLocation.name);
            setLoading(false);
        }
    };

    /**
     * Refresh location
     */
    const refreshLocation = async () => {
        await getCurrentLocation();
    };

    // Get location on mount
    useEffect(() => {
        getCurrentLocation();
    }, []);

    return {
        location,
        locationName,
        loading,
        error,
        permissionStatus,
        refreshLocation,
        requestPermission,
    };
};

export default useLocation;
