import { useMemo, useEffect, useState } from "react";
const settings = {
  snow: { count: 46, seconds: 12, variation: 11, size: 8, spread: 10 },
  leaves: { count: 16, seconds: 10, variation: 8, size: 13, spread: 9 },
  rain: { count: 65, seconds: 1.5, variation: 1, size: 12, spread: 13 },
};
function currentSeason() {
  const month = new Date().getMonth() + 1;
  return month === 12 || month <= 2
    ? "snow"
    : month >= 6 && month <= 9
      ? "rain"
      : "leaves";
}
function useMedia(query) {
  const media = useMemo(() => matchMedia(query), [query]);
  const [matches, setMatches] = useState(media.matches);
  useEffect(() => {
    const update = () => setMatches(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [media]);
  return matches;
}
function particles(mode, compact) {
  const config = settings[mode];
  const count = Math.round(config.count * (compact ? 0.52 : 1));
  return Array.from({ length: count }, (_, n) => {
    const duration = config.seconds + Math.random() * config.variation;
    return {
      left: ((n + Math.random()) / count) * 108 - 4 + "%",
      "--size": config.size + Math.random() * config.spread + "px",
      "--drift": Math.random() * 80 - 40 + "px",
      animationDuration: duration + "s",
      animationDelay: -duration * Math.random() + "s",
      opacity: 0.28 + Math.random() * 0.45,
    };
  });
}
export function Weather() {
  const [season, setSeason] = useState(currentSeason);
  const [hidden, setHidden] = useState(document.hidden);
  const reduced = useMedia("(prefers-reduced-motion: reduce)");
  const compact = useMedia("(max-width: 720px)");
  useEffect(() => {
    const update = () => {
      setHidden(document.hidden);
      setSeason(currentSeason());
    };
    const clock = setInterval(update, 60000);
    document.addEventListener("visibilitychange", update);
    return () => {
      clearInterval(clock);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);
  const items = useMemo(
    () => (reduced ? [] : particles(season, compact)),
    [season, compact, reduced],
  );
  return (
    <div id="weather" aria-hidden="true" hidden={hidden} data-season={season}>
      {items.map((style, index) => (
        <i key={index} style={style} />
      ))}
    </div>
  );
}
