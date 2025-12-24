import { getWeatherIcon, formatDate, capitalizeFirstLetter } from '../utils/formatters';

const Forecast = ({ data }) => {
  if (!data || !data.list) return null;

  // Get one forecast per day (around noon)
  const dailyForecasts = data.list.filter((item) =>
    item.dt_txt.includes('12:00:00')
  ).slice(0, 5);

  return (
    <div className="w-full max-w-2xl mx-auto mb-8">
      <h3 className="text-2xl font-bold mb-4 text-gray-800">5-Day Forecast</h3>
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {dailyForecasts.map((day, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow-md p-4 text-center hover:shadow-lg transition-shadow"
          >
            <div className="font-semibold text-gray-700 mb-2">
              {formatDate(day.dt)}
            </div>
            <img
              src={getWeatherIcon(day.weather[0].icon)}
              alt={day.weather[0].description}
              className="w-16 h-16 mx-auto"
            />
            <div className="text-2xl font-bold text-gray-800 mt-2">
              {Math.round(day.main.temp)}°C
            </div>
            <div className="text-sm text-gray-600 mt-1">
              {capitalizeFirstLetter(day.weather[0].description)}
            </div>
            <div className="text-xs text-gray-500 mt-2">
              H: {Math.round(day.main.temp_max)}° L: {Math.round(day.main.temp_min)}°
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Forecast;
