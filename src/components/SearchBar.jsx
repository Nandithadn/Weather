import React, { useState } from 'react';
import './SearchBar.css';

/**
 * SearchBar component for city input
 * @param {Function} onSearch - Callback function when search is submitted
 */
const SearchBar = ({ onSearch }) => {
    const [city, setCity] = useState('');

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();

        // Validate input is not empty
        const trimmedCity = city.trim();
        if (trimmedCity) {
            onSearch(trimmedCity);
            setCity(''); // Clear input after search
        }
    };

    return (
        <form className="search-bar" onSubmit={handleSubmit}>
            <input
                type="text"
                className="search-input"
                placeholder="Enter city name..."
                value={city}
                onChange={(e) => setCity(e.target.value)}
            />
            <button type="submit" className="search-button">
                Search
            </button>
        </form>
    );
};

export default SearchBar;
