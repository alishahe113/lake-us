import { Lake } from '../types/lake';

/**
 * Evaluates strict hydrographic & public-access quality gate.
 * Thin, non-boatable, or incomplete records are marked indexable: false (noindex)
 * so crawl budget stays focused on verified public navigable lakes and harbors.
 */
type RawLakeInput = Omit<Lake, 'faqs'> & { faqs?: Lake['faqs'] };

function evaluateLakeIndexability(lake: RawLakeInput): { indexable: boolean; reason: string } {
  if (!lake.maximumDepth || lake.maximumDepth <= 0) {
    return { indexable: false, reason: 'Missing verified maximum bathymetric depth.' };
  }
  if (!lake.officialSource || !lake.dataSourceUrl) {
    return { indexable: false, reason: 'Missing primary federal or state monitoring source.' };
  }
  const hasNoFish = lake.fishSpecies.some(f => f.toLowerCase().includes('no game fish'));
  if (hasNoFish) {
    return { indexable: false, reason: 'Protected ecological tarn without public angling or boating infrastructure.' };
  }
  const hasRamps = Array.isArray(lake.boatRamps) && lake.boatRamps.length > 0;
  const hasMarinas = Array.isArray(lake.marinas) && lake.marinas.length > 0;
  if (!hasRamps || (!hasMarinas && !lake.isGreatLakesHarbor)) {
    return { indexable: false, reason: 'Primitive backcountry access without public marina or harbor infrastructure.' };
  }
  if (lake.indexable === false) {
    return { indexable: false, reason: lake.indexReason || 'Excluded by editorial indexation policy.' };
  }
  return { indexable: true, reason: 'Meets gauge, bathymetry, and public boat access standards.' };
}

/**
 * Enriches a Lake object with factual FAQs and enforces quality indexation gating.
 */
export function enrichLake(lake: RawLakeInput): Lake {
  const existingFaqs = [...(lake.faqs || [])];
  const existingQuestionsLower = existingFaqs.map(f => f.question.toLowerCase());

  const newFaqs: { question: string; answer: string }[] = [...existingFaqs];
  const gaugeSuffix = lake.gaugeId ? ` (Station ${lake.gaugeId})` : '';

  // 1. Depth & Bathymetric profile
  const hasDepthFaq = existingQuestionsLower.some(q => q.includes('deep') || q.includes('depth'));
  if (!hasDepthFaq) {
    const maxDepthM = Math.round(lake.maximumDepth * 0.3048);
    const avgDepthStr = lake.averageDepth
      ? `, with a mean operating depth of approximately ${lake.averageDepth.toLocaleString()} feet (${Math.round(lake.averageDepth * 0.3048).toLocaleString()} meters)`
      : '';
    newFaqs.push({
      question: `How deep is ${lake.name} in ${lake.state}?`,
      answer: `${lake.name} reaches a maximum depth of ${lake.maximumDepth.toLocaleString()} feet (${maxDepthM.toLocaleString()} meters)${avgDepthStr}. Its ${lake.lakeType.toLowerCase()} basin features depth contours transitioning from shallow littoral flats into deeper main-channel drop-offs.`,
    });
  }

  // 2. Surface Acreage, Shoreline & Elevation
  const hasSizeFaq = existingQuestionsLower.some(
    q => q.includes('surface area') || q.includes('size') || q.includes('acre') || q.includes('shoreline')
  );
  if (!hasSizeFaq) {
    const sqMiles = (lake.surfaceArea / 640).toFixed(1);
    const sqKm = (lake.surfaceArea * 0.00404686).toFixed(1);
    const shorelineKm = Math.round(lake.shorelineLength * 1.60934);
    const countyStr = lake.county ? ` in ${lake.county} County` : '';
    newFaqs.push({
      question: `What is the surface area, shoreline length, and elevation of ${lake.name}?`,
      answer: `At normal conservation pool, ${lake.name} spans approximately ${lake.surfaceArea.toLocaleString()} surface acres (${sqMiles} square miles / ${sqKm} km²) at ${lake.elevation.toLocaleString()} feet above sea level, with ${lake.shorelineLength.toLocaleString()} miles (${shorelineKm.toLocaleString()} km) of shoreline${countyStr}.`,
    });
  }

  // 3. Sportfishing, Top Species & Tactics
  const hasFishingFaq = existingQuestionsLower.some(
    q => q.includes('fish') || q.includes('species') || q.includes('anglers') || q.includes('catch')
  );
  if (!hasFishingFaq) {
    const speciesList = lake.fishSpecies.length > 0 ? lake.fishSpecies.join(', ') : 'freshwater game species';
    newFaqs.push({
      question: `What game fish can you catch in ${lake.name}?`,
      answer: `Anglers on ${lake.name} target ${speciesList}. Spring spawning draws fish toward protected flats and coves, summer shifts predators to main-basin structure and thermocline depths, and autumn concentrates baitfish along windward points.`,
    });
  }

  // 4. Boating, Public Ramps & Marina Facilities
  const hasBoatingFaq = existingQuestionsLower.some(
    q => q.includes('boat') || q.includes('ramp') || q.includes('marina') || q.includes('launch')
  );
  if (!hasBoatingFaq) {
    const rampText =
      lake.boatRamps && lake.boatRamps.length > 0
        ? `Public boat launch access includes ${lake.boatRamps.slice(0, 3).join(', ')}.`
        : 'Access is limited to designated public shoreline launches.';
    const marinaText =
      lake.marinas && lake.marinas.length > 0
        ? ` Full-service marinas such as ${lake.marinas.slice(0, 2).join(' and ')} provide slips and marine services.`
        : ' Boaters should launch self-sufficiently and check local clearance depths.';
    newFaqs.push({
      question: `Can you boat on ${lake.name} and where are the public ramps?`,
      answer: `Yes, recreational boating is active on ${lake.name}. ${rampText}${marinaText} Check real-time wind gusts and small craft advisories prior to departure and follow Clean, Drain, and Dry aquatic invasive species (AIS) inspection rules.`,
    });
  }

  // 5. Data Source & Verification
  const hasSourceFaq = existingQuestionsLower.some(
    q => q.includes('source') || q.includes('data') || q.includes('verified') || q.includes('accuracy')
  );
  if (!hasSourceFaq) {
    newFaqs.push({
      question: `Where does the water level and hydrographic data for ${lake.name} come from?`,
      answer: `Hydrographic metrics and gauge references for ${lake.name} are sourced from ${lake.officialSource}${gaugeSuffix} and the USGS National Hydrography Dataset (NHD). Records were last reviewed on ${lake.lastVerified}; full source links and datum notes appear on our Data Methodology page.`,
    });
  }

  const gate = evaluateLakeIndexability(lake);

  return {
    ...lake,
    indexable: gate.indexable,
    indexReason: gate.reason,
    faqs: newFaqs,
  };
}
