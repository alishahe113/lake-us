import { GUIDES_META, GuideMeta } from './guidesMeta';

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  tableHeaders?: string[];
  tableRows?: string[][];
}

export interface FullGuide extends GuideMeta {
  intro: string;
  keyTakeaways: string[];
  sections: GuideSection[];
  faqs: { question: string; answer: string }[];
  relatedGuideSlugs: string[];
}

export const FULL_GUIDES: FullGuide[] = [
  {
    ...GUIDES_META[0], // lake-mead-water-level-today
    intro:
      'Lake Mead, impounded behind Hoover Dam on the Nevada–Arizona border, is the largest man-made reservoir in the United States by maximum volume (28.94 million acre-feet at 1,229.0 ft spillway crest / 1,221.4 ft conservation pool). Tracking Lake Mead water level today (1,041.4 ft MSL as of December 2026) against 895 ft dead pool is essential for houseboaters, launch planning, and Lower Colorado Basin water watchers.',
    keyTakeaways: [
      'Spillway crest stands at 1,229.0 ft MSL (top of normal conservation storage at 1,221.4 ft MSL); dead pool (lowest Hoover Dam intake) is 895.0 ft MSL.',
      'As of December 3, 2026, Bureau of Reclamation telemetry logs Lake Mead near 1,041.38 ft MSL (~187.6 ft below spillway datum).',
      'Only concrete ramps extending below 1,040 ft (such as Hemenway Harbor and Callville Bay extensions) remain reliably operational during multi-year drawdowns.',
    ],
    sections: [
      {
        heading: 'Key Lake Mead Elevation Benchmarks (Feet MSL)',
        paragraphs: [
          'Unlike seasonal southeastern USACE flood-control lakes that swing 4 to 8 feet each year, Lake Mead reflects decadal snowpack runoff in the Upper Colorado River Basin and scheduled releases from Glen Canyon Dam upstream at Lake Powell.',
        ],
        tableHeaders: ['Operational Elevation', 'Feet MSL', 'Hydrologic & Boating Significance'],
        tableRows: [
          ['Spillway Crest Datum', '1,229.0 ft', 'Maximum structural dam crest (~28.9M acre-feet capacity)'],
          ['Full Conservation Pool', '1,221.4 ft', 'Top of authorized normal conservation storage'],
          ['Tier 1 Shortage Trigger', '1,075.0 ft', 'Lower Basin statutory delivery cuts begin for AZ, NV, and Mexico'],
          ['Current Dec 2026 Level', '1,041.4 ft', 'Extended launch aprons open at Hemenway Harbor and Callville Bay; Echo Bay courtesy docks dry'],
          ['Minimum Power Pool', '950.0 ft', 'Hoover Dam hydroelectric turbines lose head efficiency and risk cavitation'],
          ['Dead Pool Elevation', '895.0 ft', 'Water can no longer flow downstream by gravity through Hoover Dam intakes'],
        ],
      },
      {
        heading: 'Active Public Boat Ramps & Low-Water Extensions',
        paragraphs: [
          'The National Park Service (Lake Mead NRA) dynamically extends articulated concrete mat aprons as surface levels shift. Always confirm lane width and trailer turnaround depth before towing large cruisers.',
        ],
        bullets: [
          'Hemenway Harbor (Boulder Basin, NV): Primary year-round paved launch near Boulder City; engineered low-water concrete apron stays operational below 1,050 ft.',
          'Callville Bay (North Shore, NV): Full-service marina slips, fuel dock, and extended launch lane handling houseboats and wake boats.',
          'South Cove (Arizona Side): Provides paved access to Temple Bar and Gregg Basin; steeper grade requires 4WD retrieval during gusty afternoons.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What is full pool on Lake Mead?',
        answer: 'Hoover Dam spillway crest datum is 1,229.0 feet MSL, with top of authorized normal conservation storage at 1,221.4 feet MSL (~28.9 million acre-feet total capacity).',
      },
      {
        question: 'Which Lake Mead boat ramps are open at 1,041 ft MSL?',
        answer: 'Hemenway Harbor in Nevada and South Cove in Arizona maintain extended articulated concrete aprons engineered to operate down below 1,040 ft MSL, alongside Callville Bay Marina launches.',
      },
      {
        question: 'What is Lake Mead dead pool elevation?',
        answer: 'Lake Mead reaches dead pool at 895.0 ft MSL, the lowest water intake threshold of Hoover Dam. Minimum power pool for turbine generation is 950.0 ft MSL.',
      },
    ],
    relatedGuideSlugs: ['lake-powell-water-level-today', 'safe-wind-speeds-boating', 'lake-lanier-full-pool-explained'],
  },
  {
    ...GUIDES_META[1], // lake-powell-water-level-today
    intro:
      'Lake Powell stretches 186 miles through red-rock slot canyons on the Utah–Arizona border behind Glen Canyon Dam. Because canyon ramps sit at markedly different bedrock elevations, checking Lake Powell water level today dictates whether boaters can launch from Stateline, Bullfrog, or Wahweap without driving hours around the shoreline.',
    keyTakeaways: [
      'Full pool elevation is 3,700.0 ft MSL; typical modern spring-to-late-summer operating bands range from 3,555 ft to 3,600 ft depending on Rocky Mountain snowmelt.',
      'Stateline Auxiliary Ramp and Bullfrog North Ramp Extension serve as the primary low-water heavy-craft launches.',
      'Canyon walls accelerate afternoon thermal winds—check predicted gusts before crossing open bays like Padre Bay or Bullfrog Bay.',
    ],
    sections: [
      {
        heading: 'Lake Powell Public Ramp Elevation Thresholds',
        paragraphs: [
          'Every boat ramp on Glen Canyon National Recreation Area has an engineered minimum safe operating elevation published by the National Park Service and Bureau of Reclamation.',
        ],
        tableHeaders: ['Ramp Facility', 'Location', 'Minimum Operational Elevation', 'Vessel Notes'],
        tableRows: [
          ['Stateline Auxiliary Ramp', 'South End (Wahweap, AZ/UT)', '3,520 ft MSL', 'Concrete extension supporting large houseboats and cruisers'],
          ['Bullfrog North Ramp Extension', 'North End (UT)', '3,520 ft MSL', 'Single-lane reinforced concrete slab for heavy launches'],
          ['Wahweap Main Ramp', 'Page, AZ', '3,546 ft MSL', 'Original wide concrete launch lanes near Wahweap Marina'],
          ['Antelope Point Public Ramp', 'LeChee, AZ', '3,540 ft MSL', 'Subject to single-lane restrictions near 3,540–3,550 ft'],
          ['Halls Crossing Public Ramp', 'San Juan County, UT', '3,556 ft MSL', 'Alternative north-shore launch when above 3,556 ft'],
        ],
      },
      {
        heading: 'How Spring Runoff Moves Lake Powell Elevation',
        paragraphs: [
          'Unlike rain-fed reservoirs, roughly 70% of Lake Powell’s annual inflow arrives between April and July as Upper Colorado and San Juan snowpack melts. Levels often rise 15 to 45 vertical feet during May and June before gradually drawing down through autumn and winter.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What is Lake Powell full pool level?',
        answer: 'Lake Powell full pool is 3,700.0 feet above sea level (MSL). Minimum power pool for Glen Canyon Dam hydroelectric generation is 3,490 feet MSL.',
      },
      {
        question: 'Which boat ramp stays open lowest at Lake Powell?',
        answer: 'Both the Stateline Auxiliary Ramp (south lake near Page) and the Bullfrog North Ramp Extension (north lake) are engineered to handle boat launches down to approximately 3,520 feet MSL.',
      },
    ],
    relatedGuideSlugs: ['lake-mead-water-level-today', 'safe-wind-speeds-boating', 'deepest-lakes-in-each-state'],
  },
  {
    ...GUIDES_META[2], // lake-lanier-full-pool-explained
    intro:
      'Lake Sidney Lanier in northern Georgia is one of the busiest U.S. Army Corps of Engineers reservoirs in North America. Boaters and dock owners routinely reference 1,071.0 feet MSL as full pool—but winter operational drawdowns, Buford Dam hydropower peaking releases measured at USGS station 02334430, and Corps shore-use rules shape how that number translates to real-world ramp and dock clearance.',
    keyTakeaways: [
      'Summer full conservation pool is 1,071.0 ft MSL (May–November), dropping seasonally to 1,070.0 ft winter guide curve for flood buffer capacity.',
      'Buford Dam discharge on the Chattahoochee River is tracked directly via USGS Gauge 02334430 below the dam.',
      'Each 1-foot vertical drop on Lake Lanier removes roughly 38,000 acre-feet (~12.4 billion gallons) of stored water.',
    ],
    sections: [
      {
        heading: 'Understanding Lake Lanier Pool Tiers & Action Levels',
        paragraphs: [
          'The USACE Mobile District manages Lake Lanier primarily for flood control, municipal water supply for metro Atlanta, downstream Apalachicola-Chattahoochee-Flint (ACF) minimum flows, and recreation.',
        ],
        tableHeaders: ['Elevation (ft MSL)', 'Pool Classification', 'Practical Impact on Boaters & Docks'],
        tableRows: [
          ['1,085.0 ft', 'Top of Flood Control Pool', 'Maximum surcharge capacity before emergency spillway gates open'],
          ['1,071.0 ft', 'Summer Full Pool', 'Standard May–November target; all parks, beaches, and ramps open'],
          ['1,070.0 ft', 'Winter Conservation Target', '1-foot winter flood storage cushion (Dec–Apr)'],
          ['1,066.0 ft', 'Moderate Drawdown (-5 ft)', 'Upper-creek private docks ground out; watch red clay shoals'],
          ['1,060.0 ft', 'Severe Low Water (-11 ft)', 'Courtesy docks removed at shallow USACE ramps; marker buoys exposed'],
        ],
      },
      {
        heading: 'Why Net Flow Explains Daily Level Changes',
        paragraphs: [
          'When tributary inflows from the Chattahoochee and Chestatee rivers exceed Buford Dam releases and evaporation (positive net flow), surface elevation rises. Conversely, heavy hydropower peaking releases during dry weeks create negative net flow and slowly pull Lanier down.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What is full pool on Lake Lanier?',
        answer: 'Full summer conservation pool on Lake Lanier is 1,071.0 feet above mean sea level (MSL). During winter flood-control operations, USACE targets a 1,070.0 ft seasonal guide curve.',
      },
      {
        question: 'How is Lake Lanier elevation officially measured?',
        answer: 'USACE Mobile District monitors forebay headwater elevation at Buford Dam, while downstream Chattahoochee releases are logged continuously at USGS gauge 02334430.',
      },
      {
        question: 'How low is too low for Lake Lanier boat ramps?',
        answer: 'Most deep-water USACE ramps (like Little Hall Park, Balus Creek, and Tidwell Park) remain launchable down to 1,055–1,060 ft MSL, though courtesy docks may be closed around 1,061 ft.',
      },
    ],
    relatedGuideSlugs: ['texas-lake-levels', 'lake-mead-water-level-today', 'safe-wind-speeds-boating'],
  },
  {
    ...GUIDES_META[3], // texas-lake-levels
    intro:
      'Texas contains over 180 major water supply and flood-control reservoirs with only one major natural lake (Caddo Lake). Because Texas lakes experience intense summer evaporation and regional flash floods, tracking conservation pool % full alongside live wind alerts is critical for Hill Country, Red River, and East Texas boaters.',
    keyTakeaways: [
      'Texas Water Development Board (TWDB) calculates % full against each reservoir’s Conservation Pool Elevation—not flood-control maximums.',
      'Highland Lakes like Lake Travis fluctuate dramatically (>40 ft between drought and flood); run-of-river border lakes like Lake Texoma and Toledo Bend remain far steadier.',
      'Texas reservoirs sit along wide windswept prairies and rolling hills, creating frequent afternoon southerly gusts above 20 mph.',
    ],
    sections: [
      {
        heading: 'Major Texas Reservoir Conservation Pool Benchmarks',
        paragraphs: [
          'Below are full conservation pool datums and capacity characteristics for key Texas reservoirs tracked in the Lake Maps database.',
        ],
        tableHeaders: ['Reservoir', 'Basin / Region', 'Full Conservation Pool', 'Surface Area (ac)', 'Authority / Gauge'],
        tableRows: [
          ['Toledo Bend Reservoir', 'Sabine River (TX / LA)', '172.0 ft MSL', '185,000 ac', 'Sabine River Authority / USGS'],
          ['Sam Rayburn Reservoir', 'Neches / Angelina (East TX)', '164.4 ft MSL', '114,500 ac', 'USACE Fort Worth District'],
          ['Lake Texoma', 'Red River (TX / OK)', '617.0 ft MSL', '89,000 ac', 'USACE Tulsa District (USGS 07331500)'],
          ['Lake Travis', 'Lower Colorado (Austin, TX)', '681.0 ft MSL', '18,930 ac', 'LCRA Hydromet (USGS 08154510)'],
        ],
      },
    ],
    faqs: [
      {
        question: 'How is "% Full" calculated on Texas lake levels?',
        answer: 'Texas Water Development Board (TWDB) computes % full as current conservation storage volume (in acre-feet) divided by authorized conservation pool capacity at normal full pool elevation.',
      },
      {
        question: 'Why does Lake Travis drop further than East Texas lakes?',
        answer: 'Lake Travis acts as a variable storage reservoir in the semi-arid Texas Hill Country between Austin and the Highland Lakes chain, whereas Toledo Bend lies in high-rainfall Piney Woods pine forest.',
      },
    ],
    relatedGuideSlugs: ['lake-lanier-full-pool-explained', 'lake-mead-water-level-today', 'safe-wind-speeds-boating'],
  },
  {
    ...GUIDES_META[4], // best-sailing-lakes-us
    intro:
      'Great inland sailing requires three physical ingredients: steady thermal or synoptic wind alignment, long unobstructed fetch to build clean sailing pressure, and protected marina harbors with deep-keel launch cranes or slips. These U.S. lakes and Big Water reservoirs consistently rank highest among yacht clubs and dinghy fleets.',
    keyTakeaways: [
      'Lake Champlain (VT/NY) offers a 120-mile north-south funnel between the Adirondacks and Green Mountains with reliable afternoon thermals.',
      'Lake Pontchartrain (LA) and Carlyle Lake (IL) lead "Big Water" flatland inland reservoirs for open-basin racing and predictable sea-breeze structure.',
      'Great Lakes city harbors—Traverse City, Door County, Cleveland, Chicago, and Rochester—unlock offshore cruising with breakwall shelter.',
    ],
    sections: [
      {
        heading: 'Top U.S. Sailing Lakes & Harbors by Basin Geometry',
        paragraphs: [
          'Unlike narrow twisting canyon reservoirs where mountains create swirling wind shadows, these basins deliver clean wind corridors:',
        ],
        tableHeaders: ['Lake / Harbor', 'State', 'Basin Type', 'Why Sailors Favor It'],
        tableRows: [
          ['Lake Champlain', 'VT / NY', 'Deep Glacial Valley (120 mi)', 'Venturi effect between mountain ranges builds predictable 10–18 kt winds'],
          ['Lake Pontchartrain', 'LA', '400,000-ac Tidal Estuary', 'Wide open shallow basin with zero obstacles; year-round New Orleans racing'],
          ['Carlyle Lake', 'IL', '26,000-ac Prairie Reservoir', 'Midwest’s premier inland keelboat & regatta venue near St. Louis'],
          ['Lake Michigan – Chicago & Traverse City', 'IL / MI', 'Great Lake Harbors', 'Offshore steady pressure paired with deep protected yacht basins'],
          ['Candlewood Lake', 'CT', '5,420-ac Highland Reservoir', 'Classic New England daysailing and autumn foliage cruising'],
          ['Lake Tahoe', 'CA / NV', 'High-Alpine Basin', 'Afternoon Sierra "Washoe Zephyr" thermals across emerald clear water'],
        ],
      },
    ],
    faqs: [
      {
        question: 'What makes a reservoir good for sailboats?',
        answer: 'Sailboats perform best on reservoirs with wide open main basins, minimal low timbered peninsulas that block wind, sufficient depth near marinas for keels (6+ ft), and deep-water cranes or paved ramp grades.',
      },
      {
        question: 'Where is the best sailing lake in the Midwest?',
        answer: 'Outside the Great Lakes (Chicago, Milwaukee, Door County, Traverse City, Put-in-Bay), Carlyle Lake in southern Illinois (26,000 acres) and Lake Pepin / Lake Minnetonka in Minnesota host the region’s largest active sailboat fleets.',
      },
    ],
    relatedGuideSlugs: ['lake-michigan-wind-forecast-by-city', 'lake-erie-boating-conditions', 'safe-wind-speeds-boating'],
  },
  {
    ...GUIDES_META[5], // safe-wind-speeds-boating
    intro:
      'Sustained wind speed alone misleads thousands of small-boat operators every weekend. A forecast reading "14 mph wind with 26 mph gusts" puts stiff breaking whitecaps across an open 3-mile fetch—even though the average speed sounds mild. Here are practical U.S. Coast Guard Auxiliary and National Weather Service wind/gust thresholds broken down by hull type.',
    keyTakeaways: [
      'Always size your trip around PEAK WIND GUSTS, not 2-minute sustained wind averages.',
      'Kayaks, canoes, and stand-up paddleboards (SUPs) begin struggling into headwinds above 13 mph sustained or 18 mph gusts.',
      'National Weather Service issues inland Small Craft Advisories when gusts frequently reach 23–31 mph or waves exceed 3–4 ft depending on district.',
    ],
    sections: [
      {
        heading: 'Wind & Gust Thresholds by Small Watercraft Type',
        paragraphs: [
          'Lake Maps dynamically evaluates both sustained wind speed and peak gusts on every forecast hour so high-gust conditions never display as "Good Boating Conditions".',
        ],
        tableHeaders: ['Sustained Wind', 'Peak Gusts', 'Beaufort / Surface', 'Kayak & SUP', 'Pontoon & Bass Boat', 'Sailboat & Cruiser'],
        tableRows: [
          ['0 – 6 mph', '≤ 10 mph', 'Beaufort 1–2 (Ripples)', 'Optimal (all skill levels)', 'Optimal (glassy)', 'Light air / drifting'],
          ['7 – 12 mph', '11 – 17 mph', 'Beaufort 3 (Light Chop)', 'Good near shore', 'Good boating', 'Ideal beginner sailing'],
          ['13 – 17 mph', '18 – 22 mph', 'Beaufort 4 (Whitecaps begin)', 'Caution (plan downwind)', 'Caution (windage push)', 'Lively daysailing'],
          ['18 – 24 mph', '23 – 31 mph', 'Beaufort 5 (Small Craft Adv.)', 'Unsafe in open water', 'Difficult docking / wet bow', 'Reef sails / experienced crew'],
          ['25+ mph', '32+ mph', 'Beaufort 6+ (Hazardous)', 'Stay Ashore', 'Stay Ashore', 'Gale / storm shelter only'],
        ],
      },
    ],
    faqs: [
      {
        question: 'Is 20 mph wind too windy for a pontoon boat?',
        answer: 'Yes, for most pontoon operators. Because pontoons have tall side panels and flat decks ("high windage"), 18–24 mph winds with 25+ mph gusts make marina docking very difficult and throw spray over front bows in open water.',
      },
      {
        question: 'What wind gust triggers a Small Craft Advisory on Lake Maps?',
        answer: 'Lake Maps flags "Small Craft Advisory" whenever sustained wind reaches 18+ mph OR peak wind gusts reach 23+ mph, and upgrades to "Hazardous / Stay Ashore" at 25+ mph sustained or 32+ mph gusts.',
      },
    ],
    relatedGuideSlugs: ['lake-erie-boating-conditions', 'lake-michigan-wind-forecast-by-city', 'best-sailing-lakes-us'],
  },
  {
    ...GUIDES_META[6], // lake-michigan-wind-forecast-by-city
    intro:
      'Lake Michigan spans 307 miles north to south, meaning a 22 mph westerly breeze creates glassy sheltered water off Milwaukee and Chicago while stacking 5-to-7-foot breaking waves onto Michigan City and Indiana Dunes across the pond. Comparing city harbor exposures helps Great Lakes skippers avoid surprise swell.',
    keyTakeaways: [
      'Western shore harbors (Chicago, Milwaukee, Door County east bay) sit in the lee of prevailing westerly winds, keeping nearshore chop manageable.',
      'Southern and eastern shore ports (Michigan City IN, St. Joseph MI) catch huge open-water fetch under north or northwest gales.',
      'Grand Traverse Bay (Traverse City, MI) offers rare protected deep-water sailing flanked by Old Mission Peninsula.',
    ],
    sections: [
      {
        heading: 'City-by-City Lake Michigan Wind & Fetch Exposure',
        paragraphs: [
          'Use each harbor sector profile on Lake Maps to inspect NOAA NDBC/CO-OPS wind readings localized to your launch breakwater.',
        ],
        tableHeaders: ['Harbor Sector', 'State', 'Calmest Wind Direction', 'Hazardous Onshore Direction', 'Gauge Reference'],
        tableRows: [
          ['Chicago (Monroe & Burnham)', 'IL', 'W / SW / NW', 'N / NE / E (long fetch chop)', 'NOAA CO-OPS 9087044'],
          ['Milwaukee (McKinley Marina)', 'WI', 'W / NW / SW', 'E / NE / SE', 'NOAA CO-OPS 9087057'],
          ['Door County (Sturgeon Bay)', 'WI', 'S / W (bay side)', 'N / NE (Death’s Door current)', 'NOAA CO-OPS 9087072'],
          ['Traverse City (West Arm Bay)', 'MI', 'W / E (peninsula shelter)', 'N (straight down West Bay)', 'NOAA NDBC Station'],
          ['Michigan City (Washington Park)', 'IN', 'S / SE', 'N / NW (full 280-mi fetch)', 'NOAA CO-OPS 9087023'],
        ],
      },
    ],
    faqs: [
      {
        question: 'Why are waves bigger on the Indiana and Michigan shore of Lake Michigan?',
        answer: 'Prevailing North American weather systems blow from the northwest and west, pushing wind across 80 to 250 miles of open Lake Michigan fetch before slamming directly into eastern and southern breakwaters like Michigan City and Holland.',
      },
      {
        question: 'What is the safest wind direction for boating out of Chicago harbors?',
        answer: 'Light west or southwest winds (under 15 mph) blow offshore away from the Chicago lakefront, keeping Monroe, Diversey, and Burnham nearshore waters relatively flat.',
      },
    ],
    relatedGuideSlugs: ['lake-erie-boating-conditions', 'safe-wind-speeds-boating', 'best-sailing-lakes-us'],
  },
  {
    ...GUIDES_META[7], // lake-erie-boating-conditions
    intro:
      'Lake Erie is the shallowest of the five Great Lakes (average depth just 62 feet overall, and under 30 feet in its Western Basin between Toledo, Sandusky, and Put-in-Bay). Because shallow water limits wave wavelength, steep tightly spaced waves build faster on Lake Erie than anywhere else on the Great Lakes.',
    keyTakeaways: [
      'A moderate 15–20 knot wind builds short-period, pitchy 3-to-5-foot waves within two hours on the Western Basin.',
      'Toledo and Buffalo sit at opposite ends of Erie’s 241-mile WSW-ENE axis, triggering dramatic wind-driven seiche water level swings of 3 to 7+ feet.',
      'Put-in-Bay (South Bass Island) and Sandusky Bay offer rapid island/peninsula shelter when winds shift unexpectedly.',
    ],
    sections: [
      {
        heading: 'Lake Erie Major Boating Sectors Compared',
        paragraphs: [
          'Always check sector wind direction along Ohio’s North Coast before crossing between the Marblehead Peninsula and Kelleys Island or South Bass Island.',
        ],
        tableHeaders: ['Harbor Sector', 'Basin Zone', 'Average Nearshore Depth', 'Watch For'],
        tableRows: [
          ['Toledo / Maumee Bay', 'Far Western Basin', '15 – 24 ft', 'NE gales pile high water; SW gales drop harbor depth >3 ft (seiche)'],
          ['Put-in-Bay (South Bass Island)', 'Bass Islands Archipelago', '25 – 35 ft', 'Exposed ferry/shipping lanes; sheltered mooring inside bay'],
          ['Sandusky Bay / Cedar Point', 'Protected Bay + Mouth', '8 – 18 ft (bay)', 'Strong currents and steep standing waves inside Moseley Channel cut'],
          ['Cleveland Lakefront', 'Central Basin', '40 – 65 ft', 'Longer rolling fetch swells during N / NW / NE systems; Cuyahoga plume'],
        ],
      },
    ],
    faqs: [
      {
        question: 'Why does Lake Erie get choppy so quickly?',
        answer: 'Lake Erie’s shallow 62-foot average depth (and 24-foot Western Basin) forces wind energy upward into steep, close-together waves without deep-water orbital dissipation.',
      },
      {
        question: 'What is a seiche on Lake Erie?',
        answer: 'A seiche is a standing wave slosh caused when strong southwest or northeast winds push water toward one end of Lake Erie, raising levels in Buffalo while dropping water in Toledo harbor by 3 to 7 feet within hours.',
      },
    ],
    relatedGuideSlugs: ['lake-michigan-wind-forecast-by-city', 'safe-wind-speeds-boating', 'best-sailing-lakes-us'],
  },
  {
    ...GUIDES_META[8], // ice-thickness-safety-chart
    intro:
      'Safe ice thickness is governed by crystal clarity, air temperature trends, and underwater currents—not calendar dates. Clear blue/black lake ice provides roughly twice the load-bearing strength of cloudy white "snow ice" formed from slush refreezing. Use standard Minnesota and Wisconsin DNR load minimums below before stepping onto frozen lakes.',
    keyTakeaways: [
      'Wait for at least 4 inches of NEW, CLEAR BLUE ICE before walking onto a frozen pond or lake.',
      'White opaque snow ice is only ~50% as strong as clear ice—double the required thickness measurements.',
      'Never rely on average whole-lake thickness over river inlets, pressure ridges, narrows, or aerator bubblers.',
    ],
    sections: [
      {
        heading: 'Standard New Clear Ice Load-Bearing Thickness Chart',
        paragraphs: [
          'Adopted widely by Minnesota DNR, Wisconsin DNR, Michigan DNR, and North Dakota Game & Fish:',
        ],
        tableHeaders: ['New Clear Ice Thickness', 'Permissible Load (DNR Guidelines)', 'Critical Safety Notes'],
        tableRows: [
          ['Under 4 inches', 'STAY OFF ALL ICE', 'No safe human foot traffic'],
          ['4 inches (10 cm)', 'Ice Fishing / Walking on Foot', 'Test every 100–150 ft with spud bar; wear ice picks & float suit'],
          ['5 – 7 inches', 'Snowmobile or Light ATV', 'Spread machines out; avoid pressure cracks'],
          ['8 – 12 inches', 'Small Car or Compact SUV', 'Park vehicles 50+ ft apart; never drive faster than 15 mph (wave wake under ice)'],
          ['12 – 15+ inches', 'Medium Pickup Truck / Wheelhouse', 'Verify inlet/spring zones remain clear across large basins like Mille Lacs or LOTW'],
        ],
      },
      {
        heading: 'Top Ice-Fishing States & When Safe Ice Typically Forms',
        paragraphs: [
          'Northern continental lakes—such as Lake of the Woods (MN), Mille Lacs Lake (MN), Lake Winnebago (WI), and Lake Sakakawea (ND)—typically freeze safely in December through March, whereas southern reservoirs like Lake Lanier (GA) or deep high-thermal alpine lakes like Lake Tahoe (CA/NV) never freeze safely for ice fishing.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How many inches of ice do you need to walk on to ice fish?',
        answer: 'State natural resource agencies (Minnesota, Wisconsin, Michigan, and North Dakota DNRs) state a minimum of 4 inches of new, solid clear ice is required for a person walking on foot with gear.',
      },
      {
        question: 'How thick must ice be to drive a truck on a lake?',
        answer: 'Most northern DNRs advise a minimum of 12 to 15 inches of solid clear blue ice for a medium pickup truck, parked well apart from other heavy vehicles.',
      },
    ],
    relatedGuideSlugs: ['safe-wind-speeds-boating', 'deepest-lakes-in-each-state', 'best-sailing-lakes-us'],
  },
  {
    ...GUIDES_META[9], // deepest-lakes-in-each-state
    intro:
      'Across the United States, lake maximum depths span nearly two thousand feet—from volcanic calderas like Oregon’s Crater Lake (1,949 ft) and tectonic fault valleys like Lake Tahoe (1,645 ft) down to flooded glacial fjords and deep canyon dams.',
    keyTakeaways: [
      'Crater Lake (Oregon) is the deepest lake in the U.S. at 1,949 ft, followed by Lake Tahoe (1,645 ft) and Lake Chelan (1,486 ft).',
      'Four of the five Laurentian Great Lakes—Superior (1,333 ft), Michigan (923 ft), Ontario (802 ft), and Huron (750 ft)—sit far deeper than sea level in cryptodepressions.',
      'Deepest man-made U.S. lakes include Lake Mead (532 ft) and Lake Powell (560 ft) behind massive arch-gravity concrete dams.',
    ],
    sections: [
      {
        heading: 'Deepest Documented U.S. Lakes Ranked by Official Sounding',
        paragraphs: [
          'Explore bathymetric rankings and geologic origins of the deepest American water bodies:',
        ],
        tableHeaders: ['Rank', 'Lake Name', 'State', 'Max Depth (ft)', 'Geologic Origin'],
        tableRows: [
          ['1', 'Crater Lake', 'Oregon', '1,949 ft', 'Volcanic Caldera (Mount Mazama)'],
          ['2', 'Lake Tahoe', 'California / Nevada', '1,645 ft', 'Tectonic Graben Rift Basin'],
          ['3', 'Lake Chelan', 'Washington', '1,486 ft', 'Glacial Trough Fjord'],
          ['4', 'Lake Superior', 'MI / MN / WI (US/CA)', '1,333 ft', 'Midcontinent Rift Glacial Basin'],
          ['5', 'Lake Pend Oreille', 'Idaho', '1,158 ft', 'Glacial Dammed Valley'],
          ['6', 'Iliamna Lake', 'Alaska', '988 ft', 'Glacial Outwash & Fault Basin'],
          ['7', 'Lake Michigan', 'MI / WI / IL / IN', '923 ft', 'Glacial Scour (100% US)'],
          ['8', 'Lake Ontario', 'New York (US/CA)', '802 ft', 'Glacial Scour Cryptodepression'],
        ],
      },
    ],
    faqs: [
      {
        question: 'What are the top 3 deepest lakes in the United States?',
        answer: 'The three deepest lakes in the United States are Crater Lake in Oregon (1,949 ft), Lake Tahoe on the California–Nevada border (1,645 ft), and Lake Chelan in Washington (1,486 ft).',
      },
      {
        question: 'What is a cryptodepression lake?',
        answer: 'A cryptodepression is a lake whose bottom lies below mean sea level even though its water surface is above sea level—for example, Lake Superior’s floor extends more than 730 feet below sea level.',
      },
    ],
      relatedGuideSlugs: ['lake-mead-water-level-today', 'lake-powell-water-level-today', 'ice-thickness-safety-chart'],
  },
  {
    ...GUIDES_META[10], // how-to-read-a-lake-depth-map
    intro:
      'Understanding bathymetric depth charts separates guesswork from precision navigation and structure fishing. Whether inspecting contour rings on a natural alpine lake or submerged river bends inside a flood-control reservoir, depth isolines reveal drop-offs, shallow shoals, and fish-holding ledges at a glance.',
    keyTakeaways: [
      'Closely spaced contour lines signify steep vertical underwater drop-offs and cliff ledges; wide-spaced contours mean flat littoral shelves.',
      'All bathymetric charts are calibrated to a reference datum—check current water level departure against Full Pool before trusting shallow shoal depths.',
      'Old submerged creek channels and roadbeds inside reservoirs act as four-season fish migration highways.',
    ],
    sections: [
      {
        heading: 'Core Bathymetric Contour Features Explained',
        paragraphs: [
          'Every lake depth chart translates 3D basin floor topography onto a 2D coordinate plane using equal-depth lines (isobaths).',
        ],
        tableHeaders: ['Chart Pattern', 'Underwater Topography', 'Boating & Angling Significance'],
        tableRows: [
          ['Tightly Packed Lines', 'Steep cliff wall or channel edge', 'Primary summer/winter ambush ledges; safe vertical deep anchorage'],
          ['Wide Concentric Rings', 'Gradual sand/mud flat', 'Spring spawning flats; watch propeller draft during low water'],
          ['V-Shaped Bends', 'Submerged creek channel', 'High-percentage winter suspension lanes and boat trail paths'],
          ['Isolated Closed Circles', 'Hump, reef, or sunken island', 'Top offshore walleye/smallmouth structure; mark shoals near surface'],
        ],
      },
    ],
    faqs: [
      {
        question: 'What do close lines on a lake depth chart mean?',
        answer: 'Closely spaced bathymetric contour lines indicate rapid depth change—such as a steep rocky drop-off, dam wall, or submerged river channel edge.',
      },
      {
        question: 'Do depth charts adjust automatically when water levels drop?',
        answer: 'No. Static depth charts are calibrated to full pool or Low Water Datum (LWD). Subtract any negative departure (for instance, -8 ft below full pool) from charted depths.',
      },
    ],
    relatedGuideSlugs: ['deepest-lakes-in-each-state', 'boat-launch-etiquette-ramp-fees', 'california-lake-levels'],
  },
  {
    ...GUIDES_META[11], // lake-ice-safety-by-state
    intro:
      'While safe clear ice thickness follows universal physics (4 inches minimum for foot travel), northern states govern ice fishing shanty removal deadlines, vehicle spacing, and winter aeration marking under distinct DNR statutes.',
    keyTakeaways: [
      'Minnesota, Wisconsin, Michigan, and North Dakota enforce clear spring ice-shelter removal deadlines (generally early-to-mid March by latitude zone).',
      'Southern reservoirs like Lake Lanier and Lake Travis remain ice-free all year; deep alpine basins like Tahoe and Chelan never freeze solid.',
      'Always double minimum required clear-ice inches when encountering opaque white snow-slush ice.',
    ],
    sections: [
      {
        heading: 'Northern Ice-Fishing State Shanty Rules & Benchmarks',
        paragraphs: [
          'Verify regional DNR zone dates before towing wheelhouses onto border lakes like Lake of the Woods or Lake Champlain.',
        ],
        tableHeaders: ['State', 'Governing Agency', 'Typical Safe Foot Ice Window', 'Shelter Removal Rule'],
        tableRows: [
          ['Minnesota', 'Minnesota DNR', 'Dec – Mid March', 'Zone dates: early March (South) to March 31 (Lake of the Woods)'],
          ['Wisconsin', 'Wisconsin DNR', 'Dec – March', 'South/North zone removal dates in early-to-mid March'],
          ['Michigan', 'Michigan DNR', 'Jan – March', 'Remove overnight shelters by March 15–31 depending on peninsula'],
          ['North Dakota', 'ND Game & Fish', 'Dec – March', 'Permanent houses must be off public waters by March 15'],
        ],
      },
    ],
    faqs: [
      {
        question: 'When do ice houses have to be off Minnesota lakes?',
        answer: 'Overnight shelters must be removed in early March across southern/central Minnesota and by March 31 on northern border waters like Lake of the Woods.',
      },
      {
        question: 'Can you drive a pickup on 8 inches of lake ice?',
        answer: 'No. State DNRs specify a minimum of 12 to 15 inches of clear, solid blue ice before driving medium pickup trucks onto frozen lakes.',
      },
    ],
    relatedGuideSlugs: ['ice-thickness-safety-chart', 'deepest-lakes-in-each-state', 'monthly-lake-levels-december-2026'],
  },
  {
    ...GUIDES_META[12], // best-swimming-lakes-us
    intro:
      'America’s top swimming lakes combine naturally low turbidity, sandy littoral beaches, gentle nearshore drop-offs, and warm summer thermoclines—avoiding harmful algal blooms and muddy silt flats.',
    keyTakeaways: [
      'Lake Tahoe (Emerald Bay/Sand Harbor) and Torch Lake (MI) deliver unmatched Caribbean-blue clarity.',
      'Bear Lake (UT/ID), Lake George (NY), and Flathead Lake (MT) pair crisp mountain watersheds with sandy state-park swim beaches.',
      'Check daily local health advisories for cyanobacteria or E. coli before swimming shallow warm coves in late summer.',
    ],
    sections: [
      {
        heading: 'Top Ranked Clear-Water US Swimming Lakes',
        paragraphs: [
          'Secchi clarity measurements and designated public beach access highlight the nation’s finest freshwater swimming spots:',
        ],
        tableHeaders: ['Lake', 'State', 'Secchi Clarity', 'Peak Swim Water Temp'],
        tableRows: [
          ['Lake Tahoe', 'CA / NV', '60 – 75 ft', '64°F – 68°F (July–Aug)'],
          ['Torch Lake', 'MI', '25 – 35 ft', '70°F – 74°F (July–Aug)'],
          ['Bear Lake', 'UT / ID', '18 – 28 ft', '68°F – 72°F (July–Aug)'],
          ['Lake George', 'NY', '25 – 35 ft', '72°F – 76°F (July–Aug)'],
          ['Summersville Lake', 'WV', '20 – 40 ft', '76°F – 81°F (July–Aug)'],
        ],
      },
    ],
    faqs: [
      {
        question: 'What is the clearest swimming lake in the United States?',
        answer: 'Lake Tahoe and Crater Lake have the deepest clarity (60–100+ ft), while Crater Lake limits swimming strictly to Cleetwood Cove (~55°F cold water).',
      },
      {
        question: 'Are life jackets recommended for open-lake swimming?',
        answer: 'Yes—cold-water shock in deep alpine lakes like Tahoe or Chelan and boat traffic near non-buoyed shores make bright swim buoys and life jackets smart precautions.',
      },
    ],
    relatedGuideSlugs: ['best-kayaking-lakes-us', 'safe-wind-speeds-boating', 'how-to-read-a-lake-depth-map'],
  },
  {
    ...GUIDES_META[13], // best-kayaking-lakes-us
    intro:
      'Great kayaking lakes balance sheltered wind protection, intricate cove shorelines, wildlife viewing, and calm electric-only or no-wake zones away from heavy wake-boat traffic.',
    keyTakeaways: [
      'Reelfoot Lake (TN) and Caddo Lake (TX/LA) showcase surreal baldcypress paddle trails sheltered from high winds.',
      'Lake Crescent (WA) and Lake Ouachita (AR) pair pristine undeveloped shorelines with island camping.',
      'Avoid crossing wide Great Lakes expanses whenever sustained winds exceed 12 mph or gusts reach 18+ mph.',
    ],
    sections: [
      {
        heading: 'Top Flatwater Kayaking & SUP Basins by Region',
        paragraphs: [
          'Choose protected coves and electric-only park ponds whenever afternoon gusts build above 15 mph:',
        ],
        tableHeaders: ['Lake', 'State', 'Paddling Highlight', 'Motor Rules'],
        tableRows: [
          ['Reelfoot Lake', 'TN', 'Baldcypress knees & winter eagle trails', 'Low-speed stump channels'],
          ['Lake Crescent', 'WA', '60-ft emerald Olympic Park clarity', 'Strict quiet speed zones'],
          ['Lake Ouachita', 'AR', '200+ uninhabited National Forest islands', 'Open reservoir (calm mornings)'],
          ['Lums Pond', 'DE', 'Shaded flatwater woodland cove trails', 'Electric/non-motorized only'],
        ],
      },
    ],
    faqs: [
      {
        question: 'What wind speed is unsafe for kayaking on a lake?',
        answer: 'Sustained winds of 13–17 mph or gusts of 18+ mph create tough headwinds and whitecaps for recreational kayaks and paddleboards.',
      },
      {
        question: 'Where can you kayak through cypress trees?',
        answer: 'Reelfoot Lake in Tennessee, Caddo Lake in Texas/Louisiana, and Trap Pond in Delaware feature navigable cypress forest paddle trails.',
      },
    ],
    relatedGuideSlugs: ['safe-wind-speeds-boating', 'best-swimming-lakes-us', 'best-sailing-lakes-us'],
  },
  {
    ...GUIDES_META[14], // california-lake-levels
    intro:
      'California water storage hinges on Sierra Nevada snowpack captured in massive Central Valley Project and State Water Project foothill reservoirs—led by Shasta Lake, Lake Oroville, Folsom Lake, San Luis Reservoir, and Lake Berryessa.',
    keyTakeaways: [
      'California Data Exchange Center (CDEC) tracks real-time storage in acre-feet and % of historical average across major dams.',
      'Foothill reservoirs refill heavily from December–May before agricultural summer irrigation draws levels down June–October.',
      'Lake Tahoe elevation tracks against its 6,223.0 ft natural rim and 6,229.1 ft legal maximum datum.',
    ],
    sections: [
      {
        heading: 'Major California Reservoir Benchmarks',
        paragraphs: [
          'Compare gross storage capacity, full pool datum, and operating authority for California’s premier reservoirs:',
        ],
        tableHeaders: ['Lake / Reservoir', 'Agency', 'Full Pool Datum', 'Max Depth'],
        tableRows: [
          ['Lake Shasta', 'USBR (CVP)', '1,067.0 ft MSL', '517 ft'],
          ['Lake Oroville', 'California DWR (SWP)', '900.0 ft MSL', '770 ft'],
          ['Folsom Lake', 'USBR (CVP)', '466.0 ft MSL', '266 ft'],
          ['Lake Tahoe', 'USGS / TRPA', '6,229.1 ft MSL (legal max)', '1,645 ft'],
        ],
      },
    ],
    faqs: [
      {
        question: 'What is full pool at Lake Oroville?',
        answer: 'Lake Oroville reaches top of spillway / conservation pool at 900.0 feet MSL, holding roughly 3.54 million acre-feet.',
      },
      {
        question: 'Do California lakes require mussel inspections?',
        answer: 'Yes. Tahoe, Folsom, Berryessa, Casitas, and Cachuma require pre-launch quagga/zebra mussel inspection checks.',
      },
    ],
    relatedGuideSlugs: ['lake-mead-water-level-today', 'monthly-lake-levels-december-2026', 'best-swimming-lakes-us'],
  },
  {
    ...GUIDES_META[15], // florida-lake-levels
    intro:
      'Florida freshwater basins respond rapidly to tropical wet-season rainfall (June–October) and winter dry seasons. Tracking Herbert Hoover Dike pool levels on Lake Okeechobee and Kissimmee Chain water control gates helps bass anglers navigate shallow hydrilla flats safely.',
    keyTakeaways: [
      'USACE Jacksonville District manages Lake Okeechobee generally between 12.5 ft and 15.5 ft NGVD29.',
      'Shallow 9-foot average depths mean modest 2-foot drops can restrict shallow upper marsh channels.',
      'SFWMD operates water control locks linking Lake Tohopekaliga, Cypress Lake, Hatchineha, and Lake Kissimmee.',
    ],
    sections: [
      {
        heading: 'Florida Major Lake Operating Datums',
        paragraphs: [
          'Review key elevation benchmarks across South and Central Florida’s premier bass and crappie fisheries:',
        ],
        tableHeaders: ['Lake', 'Basin', 'Normal Operating Elevation', 'Surface Acres'],
        tableRows: [
          ['Lake Okeechobee', 'Everglades Headwaters (USACE)', '13.0 – 15.5 ft', '467,200 ac'],
          ['Lake Kissimmee', 'SFWMD Kissimmee Chain', '49.0 – 52.5 ft', '34,948 ac'],
          ['Lake Tohopekaliga', 'Osceola County (SFWMD)', '52.0 – 55.0 ft', '18,810 ac'],
          ['Lake George', 'St. Johns River (SJRWMD)', '0.5 – 2.5 ft (tidal influenced)', '46,000 ac'],
        ],
      },
    ],
    faqs: [
      {
        question: 'Who manages Lake Okeechobee water level?',
        answer: 'The U.S. Army Corps of Engineers Jacksonville District manages Lake Okeechobee releases alongside the South Florida Water Management District.',
      },
      {
        question: 'What is the best time to launch on Lake Kissimmee?',
        answer: 'Year-round concrete ramps at Camp Mack, Kissimmee State Park, and Joe Overstreet Landing remain open across normal seasonal pools.',
      },
    ],
    relatedGuideSlugs: ['texas-lake-levels', 'georgia-lake-levels', 'monthly-lake-levels-december-2026'],
  },
  {
    ...GUIDES_META[16], // arizona-lake-levels
    intro:
      'Arizona boaters track two distinct telemetry networks: Bureau of Reclamation Lower Colorado River dams (Mead, Mohave, Havasu) and Salt River Project (SRP) reservoirs serving Greater Phoenix (Roosevelt, Apache, Canyon, Saguaro).',
    keyTakeaways: [
      'Lake Havasu remains remarkably steady (~446–450 ft MSL) year-round regardless of upstream Lake Mead drought.',
      'Theodore Roosevelt Lake fluctuates heavily with winter Mogollon Rim snowmelt before summer Verde/Salt irrigation draws.',
      'Lake Pleasant (Central Arizona Project) fills each winter via canal pumping before summer recreational drawdowns.',
    ],
    sections: [
      {
        heading: 'Arizona Major Reservoir Elevations & Authorities',
        paragraphs: [
          'Verify ramp extensions and SRP percent-full capacity before towing desert cruisers:',
        ],
        tableHeaders: ['Reservoir', 'Operator', 'Full Pool Datum', 'Max Depth'],
        tableRows: [
          ['Lake Havasu', 'Bureau of Reclamation', '450.0 ft MSL', '90 ft'],
          ['Theodore Roosevelt Lake', 'Salt River Project (SRP)', '2,151.0 ft MSL', '280 ft'],
          ['Lake Pleasant', 'CAP / Maricopa County', '1,702.0 ft MSL', '260 ft'],
          ['Saguaro Lake', 'Salt River Project (SRP)', '1,530.0 ft MSL', '128 ft'],
        ],
      },
    ],
    faqs: [
      {
        question: 'Does Lake Havasu drop like Lake Mead?',
        answer: 'No. Lake Havasu acts as a diversion pool behind Parker Dam for Los Angeles and Phoenix aqueducts, holding near 446–450 ft year-round.',
      },
      {
        question: 'Which Phoenix-area lake is largest?',
        answer: 'Theodore Roosevelt Lake (~18,000+ acres at full conservation pool) is the largest reservoir wholly inside Arizona.',
      },
    ],
    relatedGuideSlugs: ['lake-mead-water-level-today', 'lake-powell-water-level-today', 'california-lake-levels'],
  },
  {
    ...GUIDES_META[17], // oklahoma-lake-levels
    intro:
      'Oklahoma ranks near the top nationwide for shoreline miles thanks to more than 200 Army Corps and GRDA reservoirs across the Red, Canadian, Arkansas, and Grand river valleys.',
    keyTakeaways: [
      'USACE Tulsa District manages Eufaula, Texoma, Keystone, Tenkiller, and Broken Bow flood-control stages.',
      'Grand River Dam Authority (GRDA) publishes live gauges for Grand Lake O’ the Cherokees and Lake Hudson.',
      'Watch summer blue-green algae advisories on shallow western prairie lakes during sustained August heatwaves.',
    ],
    sections: [
      {
        heading: 'Major Oklahoma Reservoir Conservation Datums',
        paragraphs: [
          'Compare normal conservation elevation and size across Oklahoma’s top navigable waters:',
        ],
        tableHeaders: ['Lake', 'Authority', 'Conservation Pool', 'Surface Area'],
        tableRows: [
          ['Lake Eufaula', 'USACE Tulsa District', '585.0 ft MSL', '102,200 ac'],
          ['Lake Texoma', 'USACE Tulsa District', '617.0 ft MSL', '89,000 ac'],
          ['Grand Lake', 'GRDA', '744.0 ft MSL', '46,500 ac'],
          ['Broken Bow Lake', 'USACE Tulsa District', '599.5 ft MSL', '14,200 ac'],
        ],
      },
    ],
    faqs: [
      {
        question: 'How high does Lake Texoma flood during heavy spring rains?',
        answer: 'Texoma’s flood pool climbs up to 640.0 ft MSL (+23 ft above normal 617.0 ft conservation pool) before Denison Dam spillway gates open.',
      },
      {
        question: 'Does Broken Bow Lake have public boat ramps?',
        answer: 'Yes—Beavers Bend State Park, Stevens Gap, and Carson Creek offer concrete multi-lane launches.',
      },
    ],
    relatedGuideSlugs: ['texas-lake-levels', 'fishing-license-by-state', 'monthly-lake-levels-december-2026'],
  },
  {
    ...GUIDES_META[18], // georgia-lake-levels
    intro:
      'Georgia lake levels balance winter flood protection, Buford and Savannah hydropower releases, and municipal water supply for Greater Atlanta along the Chattahoochee, Etowah, Oconee, and Savannah corridors.',
    keyTakeaways: [
      'Lake Lanier targets 1,071.0 ft summer pool and 1,070.0 ft winter guide curve; Lake Allatoona drops 17 ft every winter (840 ft to 823 ft).',
      'Georgia Power operates pumped-storage Lake Oconee (435.0 ft steady band) and Lake Sinclair.',
      'USACE Savannah District manages Hartwell (660 ft) and Clarks Hill / Thurmond (330 ft).',
    ],
    sections: [
      {
        heading: 'Georgia Reservoir Pool Guides Compared',
        paragraphs: [
          'Check conservation curves across major northern Georgia waters before launching:',
        ],
        tableHeaders: ['Reservoir', 'Operator', 'Summer Pool', 'Winter Guide'],
        tableRows: [
          ['Lake Lanier', 'USACE Mobile', '1,071.0 ft MSL', '1,070.0 ft MSL'],
          ['Lake Allatoona', 'USACE Mobile', '840.0 ft MSL', '823.0 ft MSL'],
          ['Lake Hartwell', 'USACE Savannah', '660.0 ft MSL', '656.0 ft MSL'],
          ['Lake Oconee', 'Georgia Power', '435.0 ft MSL', '435.0 ft MSL (steady)'],
        ],
      },
    ],
    faqs: [
      {
        question: 'Why does Lake Oconee stay so steady compared to Lake Allatoona?',
        answer: 'Georgia Power operates Wallace Dam between Lake Oconee and Lake Sinclair as a closed pumped-storage hydro system, keeping Oconee within ~1.5 feet of 435.0 ft year-round.',
      },
      {
        question: 'Where do you check official Lake Allatoona ramps?',
        answer: 'USACE Mobile District posts daily elevation and ramp opening advisories; deep ramps like Victoria and Red Top Mountain handle low winter pools.',
      },
    ],
    relatedGuideSlugs: ['lake-lanier-full-pool-explained', 'boat-launch-etiquette-ramp-fees', 'monthly-lake-levels-december-2026'],
  },
  {
    ...GUIDES_META[19], // boat-launch-etiquette-ramp-fees
    intro:
      'Smooth boat ramp launches start in the prep staging lane—not on the concrete apron. Checking USACE $5 day-use passes, Clean-Drain-Dry AIS inspections, and low-water end-of-ramp drop-offs prevents trailer damage and weekend backups.',
    keyTakeaways: [
      'Unstrap stern tie-downs, install the transom drain plug, load coolers/gear, and raise outboard trim in the staging parking lot BEFORE backing onto the ramp.',
      'Federal USACE ramps accept $5 daily day-use passes, $40 annual Corps passes, and America the Beautiful Senior/Access passes.',
      'Never power-load trailers onto shallow dirt ramps—it carves giant washout holes right behind concrete slabs.',
    ],
    sections: [
      {
        heading: 'Pre-Launch Ramp Checklist & Fee Agencies',
        paragraphs: [
          'Follow five-minute staging habits and check applicable ramp fee systems before backing down:',
        ],
        tableHeaders: ['Ramp Operator', 'Typical Fee', 'Accepted Annual Pass'],
        tableRows: [
          ['U.S. Army Corps of Engineers', '$5 / day per vehicle+trailer', 'USACE Annual Day Use Pass ($40) or America the Beautiful Senior/Access'],
          ['State Parks Ramps', '$5 – $15 / day', 'State Park Annual Vehicle Sticker'],
          ['State Fish & Wildlife (TWRA/NCWRC)', 'Often Free ($0)', 'Covered by state fishing license or boat registration'],
        ],
      },
    ],
    faqs: [
      {
        question: 'Does the National Parks America the Beautiful pass work at USACE ramps?',
        answer: 'The Standard Interagency Pass covers National Park/NPS ramps (like Lake Mead & Glen Canyon), while USACE ramps honor Senior/Access/Military America the Beautiful passes or USACE annual passes.',
      },
      {
        question: 'Should you put your drain plug in before backing down the ramp?',
        answer: 'Always install the transom drain plug in the staging lot—never leave the drain plug loose during highway transport (illegal in most states) or forget it at launch.',
      },
    ],
    relatedGuideSlugs: ['safe-wind-speeds-boating', 'lake-powell-water-level-today', 'georgia-lake-levels'],
  },
  {
    ...GUIDES_META[20], // fishing-license-by-state
    intro:
      'Major river reservoirs like Lake Texoma, Toledo Bend, Lake Mead, Lake Champlain, and Kentucky Lake cross state boundaries. Knowing where reciprocal border licenses cover both shores—and where a second license or boundary stamp is mandatory—saves anglers steep out-of-state citations.',
    keyTakeaways: [
      'Lake Texoma offers a dedicated $12 Texoma Lake Special License valid across both TX and OK sides.',
      'Toledo Bend and Caddo Lake honor either a valid Texas OR Louisiana license boat-to-boat across the main basin.',
      'Lake Mead, Mohave, and Havasu allow reciprocal Nevada/Arizona/California shoreline or boat fishing with an inexpensive Colorado River Special Use Stamp.',
    ],
    sections: [
      {
        heading: 'Major U.S. Border Lakes Reciprocal License Summary',
        paragraphs: [
          'Verify whether your boat can cross mid-channel state lines legally on these multi-state reservoirs:',
        ],
        tableHeaders: ['Border Lake', 'States Shared', 'Reciprocal Rule Summary'],
        tableRows: [
          ['Lake Texoma', 'TX / OK', 'Dedicated Lake Texoma License covers full lake; without it, state line rules apply'],
          ['Toledo Bend', 'TX / LA', 'Reciprocal main-lake boundary honor for TX and LA resident/nonresident licenses'],
          ['Lake Mead & Mohave', 'NV / AZ', 'Home-state license + Colorado River Special Use Stamp covers boat angling across border'],
          ['Lake Champlain', 'VT / NY', 'Most main-lake boundary waters accept either VT or NY license (excl. inland bays/tribs)'],
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I fish the Oklahoma side of Lake Texoma with a Texas license?',
        answer: 'Only if you hold the Lake Texoma Special Fishing License OR an Oklahoma non-resident fishing license; a standard Texas freshwater license alone covers Texas waters.',
      },
      {
        question: 'Do you need two licenses on Toledo Bend Reservoir?',
        answer: 'No. Under the Sabine River reciprocal agreement, valid Texas or Louisiana fishing licenses cover boat anglers across the shared main reservoir.',
      },
    ],
    relatedGuideSlugs: ['oklahoma-lake-levels', 'texas-lake-levels', 'lake-mead-water-level-today'],
  },
  {
    ...GUIDES_META[21], // monthly-lake-levels-december-2026
    intro:
      'Our December 3, 2026 monthly hydrologic briefing summarizes national reservoir storage entering winter: stable California Shasta/Oroville baseline storage, ongoing multi-year Colorado Basin conservation at Lake Mead (1,041.38 ft) and Lake Powell (3,560.42 ft), Southeast USACE winter flood-buffer pools, and early upper-Midwest ice formation.',
    keyTakeaways: [
      'Lake Mead holds near 1,041.38 ft MSL (187.6 ft below spillway datum) while Lake Powell sits near 3,560.42 ft MSL.',
      'Southeast USACE reservoirs (Lanier, Hartwell, Allatoona, Cumberland) hold lower winter guide curves ahead of January–March rainstorms.',
      'Northern lakes including Lake of the Woods, Devils Lake, and Upper Red Lake enter early ice-cover season—always check 4-inch clear ice locally.',
    ],
    sections: [
      {
        heading: 'December 2026 National Reservoir Snapshot Benchmarks',
        paragraphs: [
          'Consolidated benchmark elevations recorded across key federal and state gauge stations as of December 3, 2026:',
        ],
        tableHeaders: ['Lake / Reservoir', 'State', 'Dec 3, 2026 Elevation', 'Full Pool Datum', 'Gauge Authority'],
        tableRows: [
          ['Lake Mead', 'NV / AZ', '1,041.38 ft', '1,229.0 ft spillway', 'USBR 09421000'],
          ['Lake Powell', 'UT / AZ', '3,560.42 ft', '3,700.0 ft', 'USBR 09379901'],
          ['Lake Oroville', 'CA', '824.50 ft', '900.0 ft', 'CDEC ORO'],
          ['Lake Lanier', 'GA', '1,070.48 ft', '1,071.0 ft', 'USGS 02334430'],
          ['Lake Travis', 'TX', '663.10 ft', '681.0 ft', 'USGS 08154510'],
        ],
      },
    ],
    faqs: [
      {
        question: 'Are Southeast boat ramps still open during December winter pools?',
        answer: 'Yes. Deep concrete USACE ramps on Lanier, Hartwell, Kentucky Lake, and Texoma remain ice-free and operable throughout winter.',
      },
      {
        question: 'When will Lake Powell and Lake Mead next experience peak inflows?',
        answer: 'Upper Colorado River snowmelt peaks annually between May and July following winter Rocky Mountain snowfall accumulation.',
      },
    ],
    relatedGuideSlugs: ['lake-mead-water-level-today', 'california-lake-levels', 'ice-thickness-safety-chart'],
  },
];

export const GUIDES_BY_SLUG = new Map<string, FullGuide>(FULL_GUIDES.map(g => [g.slug, g]));
