import { Lake, LakeWaterConditions } from '../types/lake';

/**
 * Deterministic pseudo-random generator seeded by string
 * Ensures consistent values per lake across renders without flickering
 */
function pseudoHash(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  return Math.abs(hash);
}

function seededFloat(seedStr: string, min: number, max: number): number {
  const hash = pseudoHash(seedStr);
  const normalized = (hash % 10000) / 10000;
  return min + normalized * (max - min);
}

function seededInt(seedStr: string, min: number, max: number): number {
  return Math.floor(seededFloat(seedStr, min, max + 1));
}

const CARDINALS = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];

export function degToCardinal(deg: number): string {
  const normalized = ((deg % 360) + 360) % 360;
  const index = Math.round(normalized / 22.5) % 16;
  return CARDINALS[index];
}

export function getLakeWaterConditions(lake: Lake): LakeWaterConditions {
  if (lake.waterConditions) {
    return lake.waterConditions;
  }

  const isReservoir = lake.lakeType === 'Reservoir';
  const fullPoolElevation = lake.elevation;

  // Realistic delta from full pool: reservoirs fluctuate between -6.0 ft and +1.5 ft; natural lakes fluctuate between -1.5 ft and +0.8 ft
  const deltaFactor = isReservoir
    ? seededFloat(lake.id + '-delta', -4.8, 1.2)
    : seededFloat(lake.id + '-delta', -1.2, 0.6);
  
  const levelDelta = parseFloat(deltaFactor.toFixed(2));
  const currentLevel = parseFloat((fullPoolElevation + levelDelta).toFixed(2));

  let levelStatus: LakeWaterConditions['levelStatus'] = 'Normal Conservation Pool';
  if (levelDelta >= 1.0) {
    levelStatus = 'Above Full Pool';
  } else if (levelDelta <= -3.5) {
    levelStatus = 'Drought Watch';
  } else if (levelDelta < -1.0) {
    levelStatus = 'Below Full Pool';
  } else if (Math.abs(levelDelta) <= 0.25) {
    levelStatus = 'Full Pool';
  }

  const trend24h = parseFloat(seededFloat(lake.id + '-trend', -0.12, 0.15).toFixed(2));
  
  // Storage capacity calculation
  const capacityPercent = Math.min(100, Math.max(68, parseFloat((95.5 + levelDelta * 1.8).toFixed(1))));
  const storageAcreFeet = Math.round(lake.surfaceArea * (lake.averageDepth || lake.maximumDepth * 0.4) * (capacityPercent / 100));

  // Inflow & Outflow based on lake surface area
  const baseFlow = Math.max(120, Math.round(Math.sqrt(lake.surfaceArea) * 14));
  const inflowVariation = seededFloat(lake.id + '-inflow', 0.85, 1.35);
  const outflowVariation = seededFloat(lake.id + '-outflow', 0.80, 1.25);
  const inflowCfs = Math.round(baseFlow * inflowVariation);
  const outflowCfs = Math.round(baseFlow * outflowVariation);

  // Water temp based on latitude (colder north, warmer south)
  const baseTemp = Math.max(50, Math.min(79, Math.round(82 - (lake.latitude - 26) * 1.35)));
  const waterTemperature = baseTemp + seededInt(lake.id + '-wtemp', -3, 3);

  // Water clarity (Secchi depth in feet)
  // Deep alpine lakes (Tahoe, Crater) have high clarity; shallow reservoirs have modest clarity
  let claritySecchiFeet = 6.5;
  if (lake.maximumDepth > 500) {
    claritySecchiFeet = parseFloat(seededFloat(lake.id + '-clarity', 25.0, 75.0).toFixed(1));
  } else if (lake.maximumDepth > 150) {
    claritySecchiFeet = parseFloat(seededFloat(lake.id + '-clarity', 10.0, 24.0).toFixed(1));
  } else {
    claritySecchiFeet = parseFloat(seededFloat(lake.id + '-clarity', 4.0, 9.5).toFixed(1));
  }

  // Wind speed & direction
  const windSpeedMph = seededInt(lake.id + '-wind', 5, 17);
  const windGustMph = windSpeedMph + seededInt(lake.id + '-gust', 4, 10);
  const windDirectionDeg = seededInt(lake.id + '-winddir', 0, 359);
  const windDirectionCardinal = degToCardinal(windDirectionDeg);

  // Wave condition from wind
  let waveCondition: LakeWaterConditions['waveCondition'] = 'Calm (< 0.5 ft)';
  let boatingSafety: LakeWaterConditions['boatingSafety'] = 'Optimal / All Watercraft';

  if (windSpeedMph <= 6) {
    waveCondition = 'Calm (< 0.5 ft)';
    boatingSafety = 'Optimal / All Watercraft';
  } else if (windSpeedMph <= 12) {
    waveCondition = 'Light Chop (0.5 - 1.0 ft)';
    boatingSafety = 'Good Boating Conditions';
  } else if (windSpeedMph <= 19) {
    waveCondition = 'Moderate Chop (1.0 - 2.0 ft)';
    boatingSafety = 'Caution for Small Craft';
  } else if (windSpeedMph <= 25) {
    waveCondition = 'Rough / Whitecaps (2.0 - 4.0 ft)';
    boatingSafety = 'Small Craft Advisory';
  } else {
    waveCondition = 'Hazardous (> 4.0 ft)';
    boatingSafety = 'Small Craft Advisory';
  }

  const barometerInHg = parseFloat(seededFloat(lake.id + '-baro', 29.85, 30.22).toFixed(2));
  const solunarRatings: LakeWaterConditions['solunarRating'][] = [
    'Peak Feeding Window',
    'Active Feeding',
    'Moderate Activity',
    'Slow Bite'
  ];
  const solunarRating = solunarRatings[seededInt(lake.id + '-solunar', 0, 3)];

  const stationNum = (10000000 + (pseudoHash(lake.id) % 89999999)).toString().slice(0, 8);
  const usgsStationId = `USGS-${stationNum}`;

  // 7-day historical water level series
  const dayNames = ['6 Days Ago', '5 Days Ago', '4 Days Ago', '3 Days Ago', '2 Days Ago', 'Yesterday', 'Today'];
  const historical7Day: LakeWaterConditions['historical7Day'] = dayNames.map((day, idx) => {
    const dayDelta = (idx - 6) * trend24h * 0.9 + seededFloat(`${lake.id}-hist-${idx}`, -0.06, 0.06);
    const dayLevel = parseFloat((currentLevel + dayDelta).toFixed(2));
    const dayInflow = Math.round(inflowCfs * seededFloat(`${lake.id}-hinf-${idx}`, 0.9, 1.12));
    const dayOutflow = Math.round(outflowCfs * seededFloat(`${lake.id}-hout-${idx}`, 0.9, 1.1));
    return {
      day,
      level: dayLevel,
      inflow: dayInflow,
      outflow: dayOutflow
    };
  });

  // 24-hour forecast in 3-hour increments
  const hours = [
    { label: '6 AM', windDelta: -2, gustDelta: -3, tempDelta: -2 },
    { label: '9 AM', windDelta: 1, gustDelta: 2, tempDelta: 0 },
    { label: '12 PM', windDelta: 3, gustDelta: 5, tempDelta: 3 },
    { label: '3 PM', windDelta: 4, gustDelta: 7, tempDelta: 5 },
    { label: '6 PM', windDelta: 2, gustDelta: 4, tempDelta: 3 },
    { label: '9 PM', windDelta: -1, gustDelta: 1, tempDelta: 0 },
    { label: '12 AM', windDelta: -3, gustDelta: -2, tempDelta: -3 },
    { label: '3 AM', windDelta: -4, gustDelta: -3, tempDelta: -4 },
  ];

  const hourlyForecast: LakeWaterConditions['hourlyForecast'] = hours.map((h, i) => {
    const speed = Math.max(3, windSpeedMph + h.windDelta);
    const gust = speed + Math.max(3, (windGustMph - windSpeedMph) + h.gustDelta);
    const deg = (windDirectionDeg + (i * 8 - 20) + 360) % 360;
    const waveFt = parseFloat((speed <= 6 ? 0.3 : speed <= 12 ? 0.8 : speed <= 18 ? 1.5 : 2.6).toFixed(1));
    const condition = speed <= 7 ? 'Gentle Breeze' : speed <= 13 ? 'Moderate Breeze' : speed <= 18 ? 'Fresh Breeze' : 'Strong Breeze';

    return {
      hour: h.label,
      windMph: speed,
      gustMph: gust,
      windDir: degToCardinal(deg),
      windDeg: deg,
      waveFt,
      waterTemp: waterTemperature + h.tempDelta,
      condition
    };
  });

  return {
    fullPoolElevation,
    currentLevel,
    levelDelta,
    levelStatus,
    trend24h,
    capacityPercent,
    storageAcreFeet,
    inflowCfs,
    outflowCfs,
    waterTemperature,
    claritySecchiFeet,
    windSpeedMph,
    windGustMph,
    windDirectionDeg,
    windDirectionCardinal,
    waveCondition,
    boatingSafety,
    barometerInHg,
    solunarRating,
    usgsStationId,
    historical7Day,
    hourlyForecast
  };
}
