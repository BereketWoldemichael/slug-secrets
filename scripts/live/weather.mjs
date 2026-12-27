// National Weather Service (api.weather.gov): free, no key, needs a User-Agent.
import { get, save } from './common.mjs';
const LAT = 36.9916, LON = -122.0583;
export function shape(hourly, forecast, alerts) {
  const h = hourly?.properties?.periods?.[0]; const f = forecast?.properties?.periods?.[0];
  if (!h) throw new Error('no hourly periods');
  return { source: `https://forecast.weather.gov/MapClick.php?lat=${LAT}&lon=${LON}`, now: { temp: h.temperature, unit: h.temperatureUnit, short: h.shortForecast }, today: f ? { name: f.name, text: f.detailedForecast } : null,
    alerts: (alerts?.features || []).map(a => ({ title: a.properties.headline || a.properties.event, until: a.properties.ends || a.properties.expires })) };
}
export async function run() {
  const pts = await (await get(`https://api.weather.gov/points/${LAT},${LON}`, { accept: 'application/geo+json' })).json();
  const [hourly, forecast, alerts] = await Promise.all([pts.properties.forecastHourly, pts.properties.forecast, 'https://api.weather.gov/alerts/active?zone=CAZ529'].map(u => get(u, { accept: 'application/geo+json' }).then(r => r.json()).catch(() => null)));
  save('weather', shape(hourly, forecast, alerts));
}
