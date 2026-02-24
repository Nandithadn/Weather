import React from 'react';
import './WeatherCard.css';

/**
 * WeatherCard component to display weather information
 * @param {Object} weather - Weather data object from API
 */
const WeatherCard = ({ weather }) => {
    const { location, current } = weather;

    return (
        <div className="weather-card">
            {/* Location header */}
            <div className="weather-header">
                <h2 className="city-name">
                    {location.name}, {location.country}
                </h2>
                <p className="local-time">{location.localtime}</p>
            </div>

            {/* Main weather info */}
            <div className="weather-main">
                <img
                    src={current.weather_icons[0]}
                    alt={current.weather_descriptions[0]}
                    className="weather-icon"
                />
                <div className="temperature-container">
                    <h1 className="temperature">{current.temperature}°C</h1>
                    <p className="weather-description">{current.weather_descriptions[0]}</p>
                </div>
            </div>

            {/* Additional weather details */}
            <div className="weather-details">
                <div className="detail-item">
                    <span className="detail-label">Feels Like</span>
                    <span className="detail-value">{current.feelslike}°C</span>
                </div>
                <div className="detail-item">
                    <span className="detail-label">Humidity</span>
                    <span className="detail-value">{current.humidity}%</span>
                </div>
                <div className="detail-item">
                    <span className="detail-label">Wind Speed</span>
                    <span className="detail-value">{current.wind_speed} km/h</span>
                </div>
                <div className="detail-item">
                    <span className="detail-label">Wind Direction</span>
                    <span className="detail-value">{current.wind_dir}</span>
                </div>
                <div className="detail-item">
                    <span className="detail-label">Pressure</span>
                    <span className="detail-value">{current.pressure} mb</span>
                </div>
                <div className="detail-item">
                    <span className="detail-label">UV Index</span>
                    <span className="detail-value">{current.uv_index}</span>
                </div>
            </div>
        </div>
    );
};

export default WeatherCard;
