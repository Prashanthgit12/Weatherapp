import axios from "axios";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL = "https://api.weatherapi.com/v1/forecast.json";

export const getWeatherByCity = (city) =>
  axios.get(BASE_URL, {
    params: {
      key: API_KEY,
      q: city,
      days: 7,
      aqi: "no",
      alerts: "no",
    },
  });

export const getWeatherByCoords = (lat, lon) =>
  axios.get(BASE_URL, {
    params: {
      key: API_KEY,
      q: `${lat},${lon}`,
      days: 7,
      aqi: "no",
      alerts: "no",
    },
  });