
export interface CurrentWeather {
  temperature: number;
  condition: string;
  high: number;
  low: number;
  humidity: number;
  windSpeed: number;
  feelsLike: number;
}

export interface DailyForecast {
  day: string;
  high: number;
  low: number;
  condition: string;
}

export interface WeatherData {
  city: string;
  current: CurrentWeather;
  forecast: DailyForecast[];
}
