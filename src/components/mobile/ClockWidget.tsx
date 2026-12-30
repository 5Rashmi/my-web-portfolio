import { useEffect, useState } from "react";
import WeatherDisplay from "../weather/WeatherDisplay";

const ClockWidget = () => {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-end justify-between gap-4 text-white [text-shadow:0_1px_4px_rgb(0_0_0/0.7)]">
      <div>
        <p className="text-5xl short:text-4xl font-light tabular-nums leading-none">
          {now.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
          })}
        </p>
        <p className="mt-1 text-sm">
          {now.toLocaleDateString("en-GB", {
            weekday: "long",
            day: "numeric",
            month: "long",
          })}
        </p>
      </div>
      <WeatherDisplay />
    </div>
  );
};

export default ClockWidget;
