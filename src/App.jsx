import { useEffect, useState } from "react";
import { getWeatherByCity, getWeatherByCoords } from "./services/data";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [isCelsius, setIsCelsius] = useState(true);

  const fetchByCity = (name) => {
    if (!name) return;
    getWeatherByCity(name)
      .then((res) => {
        setData(res.data);
        setCity(res.data.location.name);
        setError("");
      })
      .catch(() => setError("City not found"));
  };

  const fetchByLocation = () => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        getWeatherByCoords(pos.coords.latitude, pos.coords.longitude)
          .then((res) => {
            setData(res.data);
            setCity(res.data.location.name);
          })
          .catch(() => fetchByCity("Delhi"));
      },
      () => fetchByCity("Delhi")
    );
  };

  useEffect(() => {
    fetchByLocation();
  }, []);

  if (!data) return <div className="loading">Getting live weather…</div>;

  const temp = isCelsius
    ? Math.round(data.current.temp_c)
    : Math.round(data.current.temp_f);

  const isDay = data.current.is_day === 1;
  const condition = data.current.condition.text.toLowerCase();

  let bgClass = "clear";
  if (condition.includes("cloud")) bgClass = "cloudy";
  if (condition.includes("rain")) bgClass = "rain";
  if (condition.includes("snow")) bgClass = "snow";
  if (condition.includes("storm")) bgClass = "storm";

  return (
    <div className={`app ${bgClass} ${isDay ? "day" : "night"}`}>
      {/* SEARCH */}
      <div className="search">
        <input
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Search city"
        />
        <button onClick={() => fetchByCity(city)}>🔍</button>
      </div>

      {error && <p className="error">{error}</p>}

      {/* CURRENT */}
      <div className="current">
        <div>
          <h1>{temp}°</h1>
          <p className="place">
            {data.location.name}, {data.location.country}
          </p>
          <p className="date">
            {new Date(data.location.localtime).toLocaleDateString("en-US", {
              weekday: "long",
              month: "short",
              day: "numeric",
            })}
          </p>
          <p>{data.current.condition.text}</p>
        </div>
        <img src={data.current.condition.icon} alt="" />
      </div>

      {/* UNIT TOGGLE */}
      <div className="unit-toggle">
        <button onClick={() => setIsCelsius(!isCelsius)}>
          Show °{isCelsius ? "F" : "C"}
        </button>
      </div>

      {/* HOURLY */}
      <div className="hourly">
        {data.forecast.forecastday[0].hour.map((h, i) => (
          <div className="hour" key={i}>
            <span>
              {new Date(h.time).toLocaleTimeString("en-US", {
                hour: "numeric",
              })}
            </span>
            <img src={h.condition.icon} alt="" />
            <span>
              {isCelsius
                ? Math.round(h.temp_c)
                : Math.round(h.temp_f)}
              °
            </span>
          </div>
        ))}
      </div>

      {/* DAILY (GOOGLE STYLE) */}
      <div className="daily">
        {data.forecast.forecastday.map((day, i) => (
          <div className="daily-item" key={i}>
            <span className="daily-day">
              {new Date(day.date).toLocaleDateString("en-US", {
                weekday: "short",
              })}
            </span>
            <img src={day.day.condition.icon} alt="" />
            <span className="daily-temp">
              {isCelsius
                ? `${Math.round(day.day.mintemp_c)}° / ${Math.round(
                    day.day.maxtemp_c
                  )}°`
                : `${Math.round(day.day.mintemp_f)}° / ${Math.round(
                    day.day.maxtemp_f
                  )}°`}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
