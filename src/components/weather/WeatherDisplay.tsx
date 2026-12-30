import useWeather from "../../hooks/useWeather";
import Spinner from "../../ui/loading/Spinner";
import { showErrorToast } from "../../ui/toast/CustomToast";
import { getSentenceCase } from "../../utils/sentenceCaseConvert";

const WeatherDisplay = () => {
  const { weather, failed, showMyLocation } = useWeather();

  if (!weather) {
    return failed ? null : <Spinner />;
  }

  const { description, icon } = weather.weather[0];

  return (
    <button
      onClick={() =>
        showMyLocation(() =>
          showErrorToast("Allow location access to see your local weather.")
        )
      }
      title="Show weather for my location"
      className="flex items-center gap-2 text-sm text-white text-left"
    >
      <img
        src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
        alt={description}
        className="w-10 h-10"
      />
      <span className="leading-tight">
        <span className="block">
          {Math.round(weather.main.temp)}°C
          <span className="hidden sm:inline">
            {" "}
            {getSentenceCase(description)}
          </span>
        </span>
        <span className="block text-xs text-gray-300">{weather.name}</span>
      </span>
    </button>
  );
};

export default WeatherDisplay;
