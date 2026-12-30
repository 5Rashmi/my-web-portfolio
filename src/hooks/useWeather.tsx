import { useCallback, useEffect, useState } from "react";
import { getWeather } from "../utils/weather";

const MUMBAI = { lat: 19.076, lon: 72.8777 };

const useWeather = () => {
  const [weather, setWeather] = useState<any>(null);
  const [failed, setFailed] = useState(false);

  const load = useCallback(async (lat: number, lon: number, name?: string) => {
    const data = await getWeather(lat, lon);
    // The API can name a city by its wider region, so allow our own label.
    if (data) setWeather(name ? { ...data, name } : data);
    setFailed(!data);
  }, []);

  const showDefault = useCallback(
    () => load(MUMBAI.lat, MUMBAI.lon, "Mumbai"),
    [load]
  );

  const showMyLocation = useCallback(
    (onDenied?: () => void) => {
      navigator.geolocation.getCurrentPosition(
        ({ coords }) => load(coords.latitude, coords.longitude),
        () => onDenied?.(),
        { timeout: 10000 }
      );
    },
    [load]
  );

  // Only use the visitor's location straight away if they already allowed it.
  useEffect(() => {
    const start = async () => {
      const permission = await navigator.permissions
        ?.query({ name: "geolocation" })
        .catch(() => null);
      if (permission?.state === "granted") showMyLocation(showDefault);
      else showDefault();
    };
    start();
  }, [showDefault, showMyLocation]);

  return { weather, failed, showMyLocation };
};

export default useWeather;
