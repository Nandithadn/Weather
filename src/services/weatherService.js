import axios from 'axios';

/**
 * Fetches current weather data for a given city from Weatherstack API
 * @param {string} city - The name of the city to fetch weather for
 * @returns {Promise<Object>} Weather data object
 * @throws {Error} If the API request fails or city is not found
 */
export const getWeather = async (city) => {
    try {
        // Get API key from environment variables
        const apiKey = import.meta.env.VITE_WEATHERSTACK_KEY;

        if (!apiKey) {
            throw new Error('API key is not configured');
        }

        // Make API request to Weatherstack
        const response = await axios.get('http://api.weatherstack.com/current', {
            params: {
                access_key: apiKey,
                query: city,
            },
        });

        // Check if the API returned an error
        if (response.data.error) {
            throw new Error(response.data.error.info || 'Failed to fetch weather data');
        }

        // Check if location data exists
        if (!response.data.location) {
            throw new Error('City not found');
        }

        return response.data;
    } catch (error) {
        // Handle different types of errors
        if (error.response) {
            // API responded with error status
            throw new Error('Failed to fetch weather data. Please try again.');
        } else if (error.request) {
            // Request was made but no response received
            throw new Error('Network error. Please check your connection.');
        } else {
            // Other errors (including our custom errors)
            throw error;
        }
    }
};
