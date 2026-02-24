# ☀️ React Weather Application

A modern, responsive weather application built with React, Vite, and the Weatherstack API. Features dark mode, localStorage persistence, and a beautiful gradient UI.

![Weather App](https://img.shields.io/badge/React-18-blue) ![Vite](https://img.shields.io/badge/Vite-Latest-purple) ![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

- 🌍 **Real-time Weather Data** - Get current weather for any city worldwide
- 🌓 **Dark Mode** - Toggle between light and dark themes
- 💾 **Smart Persistence** - Remembers your last searched city
- 📱 **Fully Responsive** - Works perfectly on mobile, tablet, and desktop
- 🎨 **Modern UI** - Beautiful gradient backgrounds and glassmorphic cards
- ⚡ **Fast Performance** - Built with Vite for lightning-fast development
- 🎯 **Comprehensive Data** - Temperature, humidity, wind, pressure, UV index, and more

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Weatherstack API key ([Get one free here](https://weatherstack.com/))

### Installation

1. **Clone or navigate to the project directory**
```bash
cd weather
```

2. **Dependencies are already installed**, but if needed:
```bash
npm install
```

3. **Configure your API key**

Open the `.env` file and add your Weatherstack API key:
```env
VITE_WEATHERSTACK_KEY=your_api_key_here
```

4. **Start the development server**
```bash
npm run dev
```

5. **Open your browser** to `http://localhost:5173`

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint (if configured)

## 🏗️ Project Structure

```
weather/
├── src/
│   ├── components/          # React components
│   │   ├── SearchBar.jsx    # City search input
│   │   ├── WeatherCard.jsx  # Weather display
│   │   └── Loader.jsx       # Loading spinner
│   ├── services/
│   │   └── weatherService.js # API integration
│   ├── App.jsx              # Main app component
│   ├── App.css              # App styles
│   ├── main.jsx             # React entry point
│   └── index.css            # Global styles
├── .env                     # Environment variables
├── .env.example             # Environment template
├── index.html               # HTML template
└── package.json             # Dependencies
```

## 🎯 How to Use

1. **Search for a City**
   - Enter any city name (e.g., "London", "Tokyo", "New York")
   - Click "Search" or press Enter

2. **Toggle Dark Mode**
   - Click the sun/moon icon in the header

3. **View Weather Details**
   - Temperature and "feels like" temperature
   - Weather description with icon
   - Humidity, wind speed, and direction
   - Atmospheric pressure and UV index
   - Local date and time

4. **Automatic Reload**
   - Your last searched city will load automatically when you return

## 🔧 Component Details

### App.jsx
Main application component handling:
- State management (weather, loading, error, darkMode)
- localStorage integration
- Dark mode persistence
- API call orchestration

### weatherService.js
API service layer featuring:
- Axios HTTP requests
- Environment variable configuration
- Comprehensive error handling
- Data validation

### SearchBar.jsx
Search input component with:
- Controlled form input
- Input validation
- Auto-clear after search

### WeatherCard.jsx
Weather display component showing:
- Location and time
- Temperature and weather icon
- Comprehensive weather metrics
- Responsive grid layout

### Loader.jsx
Loading state component with:
- Animated spinner
- Loading message

## 🎨 Styling

- **CSS Variables** for theme switching
- **Modern Google Fonts** (Inter)
- **Gradient backgrounds**
- **Glassmorphic cards**
- **Smooth animations**
- **Mobile-first responsive design**

## 🌐 API Information

This app uses the [Weatherstack API](https://weatherstack.com/):
- **Endpoint**: `http://api.weatherstack.com/current`
- **Free Tier**: 1,000 requests/month
- **Note**: Free tier uses HTTP (HTTPS requires paid plan)

## ⚠️ Important Notes

- **API Key Required**: You must add your own Weatherstack API key in the `.env` file
- **Free Tier Limits**: Be aware of the 1,000 requests/month limit
- **Security**: Never commit your `.env` file to version control

## 📝 Environment Variables

Create a `.env` file in the root directory:

```env
VITE_WEATHERSTACK_KEY=your_weatherstack_api_key
```

## 🛠️ Technologies Used

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Axios** - HTTP client
- **Weatherstack API** - Weather data provider
- **CSS3** - Styling with modern features
- **localStorage** - Data persistence

## 📱 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## 🤝 Contributing

Feel free to fork this project and submit pull requests!

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Built with ❤️ using React and Vite

---

**Enjoy using the Weather App! 🌤️**
