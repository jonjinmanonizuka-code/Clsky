
import React, { useState, useCallback } from 'react';
import type { WeatherData, DailyForecast, CurrentWeather } from './types';
import { fetchWeatherData } from './services/geminiService';
import WeatherIcon from './components/WeatherIcon';
import LoadingSpinner from './components/LoadingSpinner';

const SearchBar: React.FC<{ onSearch: (city: string) => void; isLoading: boolean }> = ({ onSearch, isLoading }) => {
  const [city, setCity] = useState('กรุงเทพ');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (city.trim()) {
      onSearch(city.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-lg mx-auto mb-8">
      <div className="relative">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="ค้นหาเมือง..."
          disabled={isLoading}
          className="w-full px-5 py-3 text-lg text-gray-800 bg-white/90 rounded-full shadow-lg focus:outline-none focus:ring-4 focus:ring-blue-300 transition-all duration-300 disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={isLoading}
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-blue-500 hover:bg-blue-600 text-white font-bold p-2.5 rounded-full transition-colors duration-300 disabled:bg-blue-300"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
        </button>
      </div>
    </form>
  );
};

const CurrentWeatherDisplay: React.FC<{ current: CurrentWeather; city: string }> = ({ current, city }) => (
  <div className="bg-white/20 backdrop-blur-md rounded-2xl p-8 mb-8 text-white shadow-xl text-center flex flex-col items-center">
    <h2 className="text-4xl font-bold mb-2">{city}</h2>
    <p className="text-lg mb-4">{current.condition}</p>
    <div className="flex items-center justify-center space-x-6">
      <WeatherIcon condition={current.condition} className="w-28 h-28 text-yellow-300" />
      <div className="text-8xl font-extrabold">{Math.round(current.temperature)}°</div>
      <div className="text-left text-lg">
        <div>สูง: {Math.round(current.high)}°</div>
        <div>ต่ำ: {Math.round(current.low)}°</div>
      </div>
    </div>
    <div className="mt-8 grid grid-cols-3 gap-x-8 text-center w-full max-w-md">
        <div className="flex flex-col items-center">
            <span className="text-sm opacity-80">รู้สึกเหมือน</span>
            <span className="font-bold text-xl">{Math.round(current.feelsLike)}°</span>
        </div>
        <div className="flex flex-col items-center">
            <span className="text-sm opacity-80">ความชื้น</span>
            <span className="font-bold text-xl">{current.humidity}%</span>
        </div>
        <div className="flex flex-col items-center">
            <span className="text-sm opacity-80">ลม</span>
            <span className="font-bold text-xl">{current.windSpeed} กม./ชม.</span>
        </div>
    </div>
  </div>
);

const ForecastCard: React.FC<{ day: DailyForecast }> = ({ day }) => (
  <div className="flex flex-col items-center bg-white/20 backdrop-blur-sm rounded-2xl p-4 text-white flex-shrink-0 w-32 text-center shadow-lg">
    <h3 className="font-bold text-lg mb-2">{day.day}</h3>
    <WeatherIcon condition={day.condition} className="w-14 h-14 text-white mb-2" />
    <p className="text-sm mb-2 h-10 flex items-center">{day.condition}</p>
    <div className="flex justify-around w-full mt-auto">
      <span className="font-bold">{Math.round(day.high)}°</span>
      <span className="opacity-70">{Math.round(day.low)}°</span>
    </div>
  </div>
);

const ForecastDisplay: React.FC<{ forecast: DailyForecast[] }> = ({ forecast }) => (
  <div className="w-full">
     <h2 className="text-2xl font-bold text-white mb-4 text-center">พยากรณ์อากาศ 10 วัน</h2>
     <div className="flex overflow-x-auto space-x-4 pb-4">
      {forecast.map((day, index) => (
        <ForecastCard key={index} day={day} />
      ))}
    </div>
  </div>
);

const App: React.FC = () => {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = useCallback(async (city: string) => {
    setIsLoading(true);
    setError(null);
    setWeatherData(null);
    try {
      const data = await fetchWeatherData(city);
      setWeatherData(data);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('เกิดข้อผิดพลาดที่ไม่รู้จัก');
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 to-indigo-700 font-sans p-4 sm:p-8 flex flex-col items-center">
      <header className="w-full max-w-4xl mx-auto mb-6 text-center">
        <h1 className="text-4xl sm:text-5xl font-bold text-white drop-shadow-lg">
          พยากรณ์อากาศ
        </h1>
      </header>
      
      <main className="w-full max-w-4xl mx-auto">
        <SearchBar onSearch={handleSearch} isLoading={isLoading} />
        
        {isLoading && <LoadingSpinner />}
        
        {error && (
          <div className="bg-red-500/80 text-white p-4 rounded-lg text-center shadow-lg">
            <h3 className="font-bold">เกิดข้อผิดพลาด</h3>
            <p>{error}</p>
          </div>
        )}
        
        {!isLoading && !error && !weatherData && (
          <div className="text-center text-white/80 p-8 bg-black/10 rounded-lg">
            <h2 className="text-2xl">ยินดีต้อนรับ!</h2>
            <p>กรุณาใส่ชื่อเมืองเพื่อดูพยากรณ์อากาศ</p>
          </div>
        )}

        {weatherData && (
          <div className="animate-fade-in">
            <CurrentWeatherDisplay current={weatherData.current} city={weatherData.city} />
            <ForecastDisplay forecast={weatherData.forecast} />
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
