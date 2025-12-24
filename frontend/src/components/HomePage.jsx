import { useState } from 'react';
import { getCoordinatesByLocation, getCoordinatesByZip, getCurrentWeather, getForecast, getGeolocation } from '../utils/weatherServices';
import CurrentWeather from './CurrentWeather';
import Forecast from './Forecast';
import { useNavigate } from 'react-router-dom';

const HomePage = () => {
  const [location, setLocation] = useState('');
  const [searchType, setSearchType] = useState('city'); // city, zip, coords
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  
  const fetchWeatherData = async (lat, lon) => {
    try {
      setError(null);

      const [weatherData, forecastData] = await Promise.all([
        getCurrentWeather(lat, lon),
        getForecast(lat, lon),
      ]);

      setCurrentWeather(weatherData);
      setForecast(forecastData);
      console.log('Current Weather:', weatherData);
      console.log('Forecast:', forecastData);
    } catch (err) {
      setError(err.message || 'Failed to fetch weather data');
      setCurrentWeather(null);
      setForecast(null);
    }
  };
  
  const onSearch = async (location, searchType) => {
    try {
      setError(null);

      let coordinates;

      if (searchType === 'coords') {
        // Parse coordinates format: "lat,lon"
        const [lat, lon] = location.split(',').map((coord) => parseFloat(coord.trim()));
        if (isNaN(lat) || isNaN(lon)) {
          throw new Error('Invalid coordinates format. Use: latitude,longitude');
        }
        coordinates = { lat, lon };
      } else if (searchType === 'zip') {
        coordinates = await getCoordinatesByZip(location);
      } else {
        // city/town
        coordinates = await getCoordinatesByLocation(location);
      }

      if (coordinates) {
        await fetchWeatherData(coordinates.lat, coordinates.lon);
      } else {
        throw new Error('Location not found');
      }
    } catch (err) {
      setError(err.message || 'Failed to find location');
      setCurrentWeather(null);
      setForecast(null);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (location.trim()) {
      onSearch(location, searchType);
    }
  };

   const onUseCurrentLocation = async () => {
    try {
      setError(null);
      const position = await getGeolocation();
      await fetchWeatherData(position.lat, position.lon);
    } catch (err) {
      setError(err.message || 'Failed to get your location');
    }
  };

  return (
    <>
    <div className="w-full max-w-2xl mx-auto mb-8">
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex gap-2 mb-4">
          <button
            onClick={() => setSearchType('city')}
            className={`px-4 py-2 rounded ${
              searchType === 'city'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-200 text-gray-700'
            }`}
          >
            City/Town
          </button>
          <button
            onClick={() => setSearchType('zip')}
            className={`px-4 py-2 rounded ${
              searchType === 'zip'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-200 text-gray-700'
            }`}
          >
            Zip Code
          </button>
          <button
            onClick={() => setSearchType('coords')}
            className={`px-4 py-2 rounded ${
              searchType === 'coords'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-200 text-gray-700'
            }`}
          >
            Coordinates
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder={
              searchType === 'city'
                ? 'Enter city name (e.g., London, New York)'
                : searchType === 'zip'
                ? 'Enter zip code (e.g., 10001)'
                : 'Enter coordinates (e.g., 40.7128,-74.0060)'
            }
            className="flex-1 px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:bg-gray-400"
          >
            Search
          </button>
        </form>

        <button
          onClick={onUseCurrentLocation}
          className="w-full mt-4 px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 disabled:bg-gray-400"
        >
          Use Current Location
        </button>
         <button
          onClick={()=>{navigate('/rangeinput')}}
          className="w-full mt-4 px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 disabled:bg-gray-400"
        >
          Give Date Range (5 days)
          </button>
      </div>
    </div>
    <CurrentWeather data={currentWeather} />
    <Forecast data={forecast} />
    </>
  );
};

export default HomePage;
