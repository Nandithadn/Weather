import React from 'react';
import './Loader.css';

/**
 * Loading spinner component displayed while fetching weather data
 */
const Loader = () => {
    return (
        <div className="loader-container">
            <div className="spinner"></div>
            <p>Loading weather data...</p>
        </div>
    );
};

export default Loader;
