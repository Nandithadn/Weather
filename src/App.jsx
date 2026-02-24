import React, { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import Loader from './components/Loader';
import { getWeather } from './services/weatherService';
import './App.css';

/**
 * Main App component for the Weather Application
 */
function App() {
    // State management
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [darkMode, setDarkMode] = useState(false);

    // Load last searched city from localStorage on component mount
    useEffect(() => {
        const lastCity = localStorage.getItem('lastSearchedCity');
        if (lastCity) {
            handleSearch(lastCity);
        }

        // Load dark mode preference
        const darkModePreference = localStorage.getItem('darkMode') === 'true';
        setDarkMode(darkModePreference);
    }, []);

    // Apply dark mode class to body
    useEffect(() => {
        if (darkMode) {
            document.body.classList.add('dark-mode');
        } else {
            document.body.classList.remove('dark-mode');
        }
        // Save dark mode preference
        localStorage.setItem('darkMode', darkMode);
    }, [darkMode]);

    /**
     * Handle search form submission
     * @param {string} city - City name to search for
     */
    const handleSearch = async (city) => {
        // Reset previous state
        setError('');
        setLoading(true);
        setWeather(null);

        try {
            // Fetch weather data
            const data = await getWeather(city);
            setWeather(data);

            // Save last searched city to localStorage
            localStorage.setItem('lastSearchedCity', city);
        } catch (err) {
            // Display error message
            setError(err.message || 'Failed to fetch weather data');
        } finally {
            setLoading(false);
        }
    };

    /**
     * Toggle dark mode
     */
    const toggleDarkMode = () => {
        setDarkMode(!darkMode);
    };

    return (
        <div className="app">
            {/* Header */}
            <header className="app-header">
                <h1 className="app-title">
                    <span className="weather-emoji">☀️</span>
                    Weather App
                </h1>
                <button
                    className="dark-mode-toggle"
                    onClick={toggleDarkMode}
                    aria-label="Toggle dark mode"
                >
                    {darkMode ? '☀️' : '🌙'}
                </button>
            </header>

            {/* Main content */}
            <main className="app-main">
                {/* Search bar */}
                <SearchBar onSearch={handleSearch} />

                {/* Error message */}
                {error && (
                    <div className="error-message">
                        <span className="error-icon">⚠️</span>
                        {error}
                    </div>
                )}

                {/* Loading state */}
                {loading && <Loader />}

                {/* Weather card */}
                {!loading && !error && weather && (
                    <WeatherCard weather={weather} />
                )}

                {/* Initial message */}
                {!loading && !error && !weather && (
                    <div className="welcome-message">
                        <p>🌍 Search for a city to see the weather!</p>
                    </div>
                )}
            </main>

            {/* Footer */}
            <footer className="app-footer">
                <p>Powered by Weatherstack API</p>
            </footer>
        </div>
    );
}

export default App;
