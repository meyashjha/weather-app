import { getWeatherIcon, formatTime, capitalizeFirstLetter } from '../utils/formatters';

const CurrentWeather = ({ data }) => {
  if (!data) return null;

  return (
    <div className="w-full max-w-2xl mx-auto mb-8">
      <div className="bg-linear-to-br from-blue-400 to-blue-600 rounded-lg shadow-lg p-8 text-white">
        <div className="text-center mb-4">
          <h2 className="text-3xl font-bold">{data.name}</h2>
          <p className="text-lg">{data.sys.country}</p>
        </div>

        <div className="flex items-center justify-center mb-6">
          <img
            src={getWeatherIcon(data.weather[0].icon)}
            alt={data.weather[0].description}
            className="w-32 h-32"
          />
          <div className="text-center">
            <div className="text-6xl font-bold">{Math.round(data.main.temp)}°C</div>
            <div className="text-xl mt-2">
              {capitalizeFirstLetter(data.weather[0].description)}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          <div className="bg-white/20 rounded p-3 text-center">
            <div className="text-sm">Feels Like</div>
            <div className="text-xl font-bold">{Math.round(data.main.feels_like)}°C</div>
          </div>
          <div className="bg-white/20 rounded p-3 text-center">
            <div className="text-sm">Humidity</div>
            <div className="text-xl font-bold">{data.main.humidity}%</div>
          </div>
          <div className="bg-white/20 rounded p-3 text-center">
            <div className="text-sm">Wind Speed</div>
            <div className="text-xl font-bold">{data.wind.speed} m/s</div>
          </div>
          <div className="bg-white/20 rounded p-3 text-center">
            <div className="text-sm">Pressure</div>
            <div className="text-xl font-bold">{data.main.pressure} hPa</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-4">
          <div className="bg-white/20 rounded p-3 text-center">
            <div className="text-sm">Sunrise</div>
            <div className="text-lg font-bold">{formatTime(data.sys.sunrise)}</div>
          </div>
          <div className="bg-white/20 rounded p-3 text-center">
            <div className="text-sm">Sunset</div>
            <div className="text-lg font-bold">{formatTime(data.sys.sunset)}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CurrentWeather;
