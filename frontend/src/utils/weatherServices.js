import axios from 'axios';
import { API_KEY, BASE_URL } from './config';

// Get weather by city name directly (simplest approach)
export const getWeatherByCity = async (cityName) => {
  try {
    const response = await axios.get(`${BASE_URL}/weather`, {
      params: {
        q: cityName,
        appid: API_KEY,
        units: 'metric',
      },
    });
    return response.data;
  } catch (error) {
    throw new Error('Location not found');
  }
};

// Get coordinates from location name (returns coordinates for weather calls)
export const getCoordinatesByLocation = async (location) => {
  try {
    const response = await axios.get(`${BASE_URL}/weather`, {
      params: {
        q: location,
        appid: API_KEY,
        units: 'metric',
      },
    });
    return {
      lat: response.data.coord.lat,
      lon: response.data.coord.lon,
    };
  } catch (error) {
    throw new Error('Location not found');
  }
};

// Get coordinates from zip code
export const getCoordinatesByZip = async (zipCode, countryCode = 'US') => {
  try {
    // Use general query parameter which works better for all zip codes
    const response = await axios.get(`${BASE_URL}/weather`, {
      params: {
        q: zipCode,
        appid: API_KEY,
        units: 'metric',
      },
    });
    return {
      lat: response.data.coord.lat,
      lon: response.data.coord.lon,
    };
  } catch (error) {
    throw new Error('Invalid zip code - try entering the city name instead');
  }
};

// Get current weather by coordinates
export const getCurrentWeather = async (lat, lon) => {
  try {
    const response = await axios.get(`${BASE_URL}/weather`, {
      params: {
        lat,
        lon,
        appid: API_KEY,
        units: 'metric',
      },
    });
    return response.data;
  } catch (error) {
    throw new Error('Failed to fetch weather data');
  }
};

// Get 5-day forecast by coordinates
export const getForecast = async (lat, lon) => {
  try {
    const response = await axios.get(`${BASE_URL}/forecast`, {
      params: {
        lat,
        lon,
        appid: API_KEY,
        units: 'metric',
      },
    });
    return response.data;
  } catch (error) {
    throw new Error('Failed to fetch forecast data');
  }
};

export const getGeolocation = () => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by your browser'));
    } else {
        console.log('Getting geolocation...');
        console.log(navigator.geolocation);
      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            lat: position.coords.latitude,
            lon: position.coords.longitude,
          });
        },
        (error) => {
          reject(new Error('Unable to retrieve your location'));
        }
      );
    }
  });
};