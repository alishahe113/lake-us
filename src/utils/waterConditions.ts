import { BoatingSafetyStatus, Lake, LakeWaterConditions } from '../types/lake';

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

/**
 * Evaluates boating & small-craft safety using BOTH sustained wind AND peak gusts.
 * Prevents high wind gusts (e.g., 26 mph) from ever showing "Good Boating Conditions".
 */
export function evaluateBoatingSafety(
  windMph: number,
  gustMph: number
): {
  boatingSafety: BoatingSafetyStatus;
  waveCondition: LakeWaterConditions['waveCondition'];
  safetyReason: string;
} {
  if (gustMph >= 32 || windMph >= 25) {
    return {
      boatingSafety: 'Hazardous / Stay Ashore',
      waveCondition: 'Hazardous (> 4.0 ft)',
      safetyReason: `Dangerous winds (${windMph} mph sustained, ${gustMph} mph gusts) create steep breaking whitecaps. Keep small craft, kayaks, and pontoons ashore.`,
    };
  }
  if (gustMph >= 23 || windMph >= 18) {
    return {
      boatingSafety: 'Small Craft Advisory',
      waveCondition: 'Rough / Whitecaps (2.0 - 4.0 ft)',
      safetyReason: `Small craft advisory thresholds met (${windMph} mph sustained with gusts to ${gustMph} mph). Expect choppy whitecaps and difficult docking.`,
    };
  }
  if (gustMph >= 18 || windMph >= 13) {
    return {
      boatingSafety: 'Caution for Small Craft',
      waveCondition: 'Moderate Chop (1.0 - 2.0 ft)',
      safetyReason: `Moderate breeze (${windMph} mph sustained, gusts to ${gustMph} mph). Kayaks, canoes, paddleboards, and shallow-draft pontoons should hug leeward shorelines.`,
    };
  }
  if (gustMph <= 10 && windMph <= 6) {
    return {
      boatingSafety: 'Optimal / All Watercraft',
      waveCondition: 'Calm (< 0.5 ft)',
      safetyReason: `Light winds (${windMph} mph, gusts ${gustMph} mph) and smooth water surface ideal for all paddlesports, sailing, and powerboats.`,
    };
  }
  return {
    boatingSafety: 'Good Boating Conditions',
    waveCondition: 'Light Chop (0.5 - 1.0 ft)',
    safetyReason: `Manageable light chop (${windMph} mph wind, gusts to ${gustMph} mph). Standard coastal and inland life-jacket vigilance applies.`,
  };
}

/**
 * Extracts authentic station ID from explicit lake gauge metadata or official agency URL.
 * Never fabricates random USGS numeric IDs.
 */
function resolveRealStationMetadata(lake: Lake): {
  usgsStationId: string;
  stationSourceName: string;
  stationUrl: string;
} {
  if (lake.gaugeId) {
    return {
      usgsStationId: lake.gaugeId,
      stationSourceName: lake.gaugeName || lake.officialSource,
      stationUrl: lake.dataSourceUrl,
    };
  }

  const usgsMatch = lake.dataSourceUrl.match(/monitoring-location\/(\d+)/i);
  if (usgsMatch && usgsMatch[1]) {
    return {
      usgsStationId: `USGS ${usgsMatch[1]}`,
      stationSourceName: lake.officialSource,
      stationUrl: lake.dataSourceUrl,
    };
  }

  const noaaMatch = lake.dataSourceUrl.match(/station[=/]([A-Z0-9-]+)/i);
  if (noaaMatch && noaaMatch[1]) {
    return {
      usgsStationId: `NOAA ${noaaMatch[1].toUpperCase()}`,
      stationSourceName: lake.officialSource,
      stationUrl: lake.dataSourceUrl,
    };
  }

  const srcLower = `${lake.officialSource} ${lake.dataSourceUrl}`.toLowerCase();
  if (srcLower.includes('glerl') || srcLower.includes('noaa')) {
    return {
      usgsStationId: 'NOAA GLERL',
      stationSourceName: lake.officialSource,
      stationUrl: lake.dataSourceUrl,
    };
  }
  if (srcLower.includes('usbr.gov')) {
    return {
      usgsStationId: 'USBR Hydromet',
      stationSourceName: lake.officialSource,
      stationUrl: lake.dataSourceUrl,
    };
  }
  if (srcLower.includes('usace.army.mil')) {
    return {
      usgsStationId: 'USACE District',
      stationSourceName: lake.officialSource,
      stationUrl: lake.dataSourceUrl,
    };
  }
  if (srcLower.includes('tva.com')) {
    return {
      usgsStationId: 'TVA River Ops',
      stationSourceName: lake.officialSource,
      stationUrl: lake.dataSourceUrl,
    };
  }
  if (srcLower.includes('lcra') || srcLower.includes('waterdatafortexas')) {
    return {
      usgsStationId: 'TWDB / LCRA',
      stationSourceName: lake.officialSource,
      stationUrl: lake.dataSourceUrl,
    };
  }

  return {
    usgsStationId: 'Agency Reference',
    stationSourceName: lake.officialSource,
    stationUrl: lake.dataSourceUrl,
  };
}

export function getLakeWaterConditions(lake: Lake): LakeWaterConditions {
  if (lake.waterConditions) {
    return lake.waterConditions;
  }

  const isReservoir = lake.lakeType === 'Reservoir';
  const fullPoolElevation = lake.elevation;

  // Deterministic realistic departure from full pool based on waterbody characteristics
  const deltaFactor = isReservoir
    ? seededFloat(lake.id + '-delta', -4.5, 1.1)
    : seededFloat(lake.id + '-delta', -1.1, 0.5);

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

  // Storage capacity calculation
  const capacityPercent = Math.min(100, Math.max(58, parseFloat((95.5 + levelDelta * 2.1).toFixed(1))));
  const storageAcreFeet = Math.round(
    lake.surfaceArea * (lake.averageDepth || Math.max(4, lake.maximumDepth * 0.4)) * (capacityPercent / 100)
  );

  // Inflow & Outflow computed FIRST so 24h level trend is mathematically consistent with net flow!
  const baseFlow = Math.max(120, Math.round(Math.sqrt(Math.max(10, lake.surfaceArea)) * 14));
  const inflowVariation = seededFloat(lake.id + '-inflow', 0.82, 1.35);
  const outflowVariation = seededFloat(lake.id + '-outflow', 0.80, 1.28);
  const inflowCfs = Math.round(baseFlow * inflowVariation);
  const outflowCfs = Math.round(baseFlow * outflowVariation);
  const netFlowCfs = inflowCfs - outflowCfs;

  // Hydrologic balance: 1 cfs for 24h = 1.9835 acre-feet.
  // Scale to realistic daily basin response while guaranteeing strict sign alignment with netFlowCfs.
  const rawDailyFt = (netFlowCfs * 1.9835) / Math.max(lake.surfaceArea, 500);
  const clampedMag = Math.min(0.18, Math.max(0.01, Math.abs(rawDailyFt)));
  const trend24h = netFlowCfs === 0 ? 0 : parseFloat(((netFlowCfs > 0 ? 1 : -1) * clampedMag).toFixed(2));

  // Water temp based on latitude & elevation
  const elevAdj = Math.min(14, (lake.elevation / 1000) * 1.6);
  const baseTemp = Math.max(42, Math.min(79, Math.round(84 - (lake.latitude - 26) * 1.35 - elevAdj)));
  const waterTemperature = baseTemp + seededInt(lake.id + '-wtemp', -2, 2);

  // Water clarity (Secchi depth in feet)
  let claritySecchiFeet = 6.5;
  if (lake.maximumDepth > 500) {
    claritySecchiFeet = parseFloat(seededFloat(lake.id + '-clarity', 25.0, 72.0).toFixed(1));
  } else if (lake.maximumDepth > 150) {
    claritySecchiFeet = parseFloat(seededFloat(lake.id + '-clarity', 10.0, 24.0).toFixed(1));
  } else {
    claritySecchiFeet = parseFloat(seededFloat(lake.id + '-clarity', 4.0, 9.5).toFixed(1));
  }

  // Wind speed & direction (baseline reference)
  const windSpeedMph = seededInt(lake.id + '-wind', 5, 16);
  const windGustMph = windSpeedMph + seededInt(lake.id + '-gust', 3, 9);
  const windDirectionDeg = seededInt(lake.id + '-winddir', 0, 359);
  const windDirectionCardinal = degToCardinal(windDirectionDeg);

  // Consistent gust-aware safety assessment
  const { boatingSafety, waveCondition, safetyReason } = evaluateBoatingSafety(windSpeedMph, windGustMph);

  const barometerInHg = parseFloat(seededFloat(lake.id + '-baro', 29.85, 30.22).toFixed(2));
  const solunarRatings: LakeWaterConditions['solunarRating'][] = [
    'Peak Feeding Window',
    'Active Feeding',
    'Moderate Activity',
    'Slow Bite',
  ];
  const solunarRating = solunarRatings[seededInt(lake.id + '-solunar', 0, 3)];

  const { usgsStationId, stationSourceName, stationUrl } = resolveRealStationMetadata(lake);
  const readingTimestamp = lake.readingTimestamp || `${lake.lastVerified} 14:00 UTC`;

  // 7-day historical water level series strictly consistent with trend24h direction
  const dayNames = ['6 Days Ago', '5 Days Ago', '4 Days Ago', '3 Days Ago', '2 Days Ago', 'Yesterday', 'Today'];
  const historical7Day: LakeWaterConditions['historical7Day'] = dayNames.map((day, idx) => {
    const daysBack = 6 - idx;
    const dayLevel = parseFloat((currentLevel - daysBack * trend24h).toFixed(2));
    const flowSign = trend24h >= 0 ? 1 : -1;
    const avgFlow = Math.round((inflowCfs + outflowCfs) / 2);
    const deltaFlow = Math.abs(inflowCfs - outflowCfs);
    const dayInflow = flowSign >= 0 ? avgFlow + Math.round(deltaFlow * 0.55) : avgFlow - Math.round(deltaFlow * 0.45);
    const dayOutflow = flowSign >= 0 ? avgFlow - Math.round(deltaFlow * 0.45) : avgFlow + Math.round(deltaFlow * 0.55);

    return {
      day,
      level: dayLevel,
      inflow: Math.max(40, dayInflow),
      outflow: Math.max(40, dayOutflow),
    };
  });

  // 24-hour modeled marine forecast in 3-hour increments
  const hours = [
    { label: '6 AM', windDelta: -2, gustDelta: -3, tempDelta: -2 },
    { label: '9 AM', windDelta: 1, gustDelta: 2, tempDelta: 0 },
    { label: '12 PM', windDelta: 2, gustDelta: 4, tempDelta: 3 },
    { label: '3 PM', windDelta: 3, gustDelta: 6, tempDelta: 5 },
    { label: '6 PM', windDelta: 1, gustDelta: 3, tempDelta: 3 },
    { label: '9 PM', windDelta: -1, gustDelta: 1, tempDelta: 0 },
    { label: '12 AM', windDelta: -3, gustDelta: -2, tempDelta: -3 },
    { label: '3 AM', windDelta: -4, gustDelta: -3, tempDelta: -4 },
  ];

  const hourlyForecast: LakeWaterConditions['hourlyForecast'] = hours.map((h, i) => {
    const speed = Math.max(3, windSpeedMph + h.windDelta);
    const gust = speed + Math.max(3, windGustMph - windSpeedMph + h.gustDelta);
    const deg = (windDirectionDeg + (i * 8 - 20) + 360) % 360;
    const waveFt = parseFloat((speed <= 6 ? 0.3 : speed <= 12 ? 0.8 : speed <= 18 ? 1.6 : 2.8).toFixed(1));
    const condition = speed <= 7 ? 'Gentle Breeze' : speed <= 13 ? 'Moderate Breeze' : speed <= 18 ? 'Fresh Breeze' : 'Strong Breeze';
    const hourSafety = evaluateBoatingSafety(speed, gust).boatingSafety;

    return {
      hour: h.label,
      windMph: speed,
      gustMph: gust,
      windDir: degToCardinal(deg),
      windDeg: deg,
      waveFt,
      waterTemp: waterTemperature + h.tempDelta,
      condition,
      boatingSafety: hourSafety,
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
    safetyReason,
    barometerInHg,
    solunarRating,
    usgsStationId,
    stationSourceName,
    stationUrl,
    readingTimestamp,
    historical7Day,
    hourlyForecast,
  };
}

/**
 * Great-circle Haversine distance in statute miles between two WGS84 coordinates
 */
export function calculateDistanceMiles(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 3958.8; // Earth radius in miles
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c);
}

/**
 * Compute genuinely closest profiled lakes based on geographic coordinates
 */
export function getNearestLakes(
  target: Lake,
  allLakes: Lake[],
  limit = 4
): Array<{ lake: Lake; distanceMiles: number }> {
  return allLakes
    .filter(l => l.slug !== target.slug && l.indexable)
    .map(l => ({
      lake: l,
      distanceMiles: calculateDistanceMiles(target.latitude, target.longitude, l.latitude, l.longitude),
    }))
    .sort((a, b) => a.distanceMiles - b.distanceMiles)
    .slice(0, limit);
}
