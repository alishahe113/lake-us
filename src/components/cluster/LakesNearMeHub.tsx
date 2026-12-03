import React, { useState, useMemo } from 'react';
import { Compass, Navigation, MapPin, ArrowRight, Radio } from 'lucide-react';
import { LAKES_DATA } from '../../data/lakes';
import { METRO_CITIES, METRO_CITIES_BY_SLUG, MetroCityHub } from '../../data/metroCities';
import { calculateDistanceMiles, DATA_AS_OF_DATE, getLakeWaterConditions } from '../../utils/waterConditions';

interface LakesNearMeHubProps {
  onNavigate: (path: string) => void;
  citySlug?: string;
}

export const LakesNearMeHub: React.FC<LakesNearMeHubProps> = ({ onNavigate, citySlug }) => {
  const matchedCity: MetroCityHub | undefined = citySlug ? METRO_CITIES_BY_SLUG.get(citySlug) : undefined;
  const fallbackCity = METRO_CITIES[0];
  const activeCenter = matchedCity || fallbackCity;

  const [userCoords, setUserCoords] = useState<{ lat: number; lon: number; label: string } | null>(null);
  const [locError, setLocError] = useState<string | null>(null);
  const [radiusMiles, setRadiusMiles] = useState<number>(activeCenter.defaultRadiusMiles || 150);

  const originLat = userCoords ? userCoords.lat : activeCenter.latitude;
  const originLon = userCoords ? userCoords.lon : activeCenter.longitude;

  const handleUseLocation = () => {
    setLocError(null);
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setLocError('Browser geolocation is unavailable. Select a metro area below.');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      pos => {
        setUserCoords({
          lat: pos.coords.latitude,
          lon: pos.coords.longitude,
          label: `Your Coordinates (${pos.coords.latitude.toFixed(2)}, ${pos.coords.longitude.toFixed(2)})`,
        });
      },
      () => {
        setLocError('Location permission denied. Select any metro city hub below.');
      },
      { timeout: 8000 }
    );
  };

  const nearbyLakes = useMemo(() => {
    const indexable = LAKES_DATA.filter(l => l.indexable);
    const withDist = indexable
      .map(lake => ({
        lake,
        cond: getLakeWaterConditions(lake),
        distanceMiles: calculateDistanceMiles(originLat, originLon, lake.latitude, lake.longitude),
      }))
      .sort((a, b) => a.distanceMiles - b.distanceMiles);

    const withinRadius = withDist.filter(item => item.distanceMiles <= radiusMiles);
    return withinRadius.length >= 4 ? withinRadius.slice(0, 40) : withDist.slice(0, 20);
  }, [originLat, originLon, radiusMiles]);

  const pageHeading = matchedCity
    ? `Lakes Near ${matchedCity.cityName}, ${matchedCity.stateCode}: Water Levels & Distances`
    : 'Lakes Near Me: Live Water Levels, Boat Ramps & Distances';

  return (
    <div className="min-h-screen bg-[#07090E] text-slate-100 pb-20">
      <section className="border-b border-slate-800 bg-slate-900/50 pt-8 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 uppercase tracking-wider">
            <Compass className="w-4 h-4" />
            <span>Haversine Distance Finder · Updated {DATA_AS_OF_DATE}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            {pageHeading}
          </h1>

          <p className="text-base text-slate-300 max-w-3xl leading-relaxed">
            {matchedCity
              ? matchedCity.highlightSummary
              : 'Find profiled lakes, reservoirs, and Great Lakes harbors sorted by straight-line mileage from your browser GPS location or 20 major US metropolitan areas.'}
          </p>

          {/* Controls */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleUseLocation}
              className="px-4 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-semibold flex items-center gap-2 transition-colors cursor-pointer shadow-md"
            >
              <Navigation className="w-4 h-4" />
              <span>Find Lakes Near My Location</span>
            </button>

            <div className="flex items-center gap-1.5 bg-slate-950 border border-slate-800 rounded-xl p-1 text-xs">
              {[75, 120, 180, 300].map(r => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRadiusMiles(r)}
                  className={`px-3 py-1.5 rounded-lg font-mono cursor-pointer transition-colors ${
                    radiusMiles === r ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {r} mi
                </button>
              ))}
            </div>

            <span className="text-xs font-mono text-slate-400">
              Origin:{' '}
              <strong className="text-cyan-300">
                {userCoords ? userCoords.label : `${activeCenter.cityName}, ${activeCenter.stateCode}`}
              </strong>
            </span>
          </div>

          {locError && (
            <p className="text-xs text-amber-400">{locError}</p>
          )}
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-12">
        {/* Nearest Lakes Table */}
        <section className="bg-slate-900/60 border border-slate-800 rounded-2xl overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <MapPin className="w-4 h-4 text-cyan-400" />
              <span>
                Closest Profiled Lakes ({nearbyLakes.length} within {radiusMiles} mi)
              </span>
            </h2>
            <span className="text-xs font-mono text-slate-400">WGS84 Straight-Line Distance</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-950/60 text-slate-400 font-mono uppercase">
                  <th className="py-3 px-4">Distance</th>
                  <th className="py-3 px-4">Lake</th>
                  <th className="py-3 px-4">State</th>
                  <th className="py-3 px-4 text-right">Water Level</th>
                  <th className="py-3 px-4 text-right">Wind / Gusts</th>
                  <th className="py-3 px-4">Boating Safety</th>
                  <th className="py-3 px-4 text-right">Ramps</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {nearbyLakes.map(({ lake, cond, distanceMiles }) => (
                  <tr key={lake.slug} className="hover:bg-slate-800/40 transition-colors">
                    <td className="py-3 px-4 font-mono tabular-nums font-bold text-cyan-300">
                      {distanceMiles} mi
                    </td>
                    <td className="py-3 px-4 font-semibold text-white">
                      <a
                        href={`/lake/${lake.slug}/`}
                        onClick={e => {
                          e.preventDefault();
                          onNavigate(`/lake/${lake.slug}/`);
                        }}
                        className="text-cyan-300 hover:text-cyan-200 hover:underline"
                      >
                        {lake.name}
                      </a>
                    </td>
                    <td className="py-3 px-4 text-slate-300">{lake.stateCode}</td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums text-white">
                      {cond.currentLevel.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} ft
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-300">
                      {cond.windSpeedMph}/{cond.windGustMph} mph {cond.windDirectionCardinal}
                    </td>
                    <td className="py-3 px-4 text-slate-300">{cond.boatingSafety}</td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-400">
                      {lake.boatRamps.length}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 20 Metro Lake Hubs Directory */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Radio className="w-4 h-4 text-cyan-400" />
              <span>Lakes Near Major US Metro Areas (20 Cities)</span>
            </h2>
            {matchedCity && (
              <a
                href="/lakes-near-me/"
                onClick={e => {
                  e.preventDefault();
                  onNavigate('/lakes-near-me/');
                }}
                className="text-xs text-cyan-400 hover:underline font-semibold flex items-center gap-1"
              >
                <span>All Metro Hubs</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {METRO_CITIES.map(city => {
              const isCurrent = matchedCity?.slug === city.slug;
              return (
                <a
                  key={city.slug}
                  href={`/lakes-near/${city.slug}/`}
                  onClick={e => {
                    e.preventDefault();
                    setUserCoords(null);
                    setRadiusMiles(city.defaultRadiusMiles);
                    onNavigate(`/lakes-near/${city.slug}/`);
                  }}
                  className={`p-4 rounded-xl border transition-colors block ${
                    isCurrent
                      ? 'bg-cyan-950/50 border-cyan-500 text-white'
                      : 'bg-slate-900/70 border-slate-800 hover:border-cyan-500/60 text-slate-200'
                  }`}
                >
                  <div className="font-bold text-sm">
                    Lakes Near {city.cityName}, {city.stateCode}
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                    {city.highlightSummary}
                  </p>
                </a>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
