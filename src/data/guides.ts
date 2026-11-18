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
      'Lake Mead, impounded behind Hoover Dam on the Nevada–Arizona border, is the largest man-made reservoir in the United States by maximum volume (28.94 million acre-feet at full pool). Tracking Lake Mead water level today against its 1,221.4 ft full pool and 895 ft dead pool benchmarks is essential for houseboaters, launch planning, and Lower Colorado Basin water watchers.',
    keyTakeaways: [
      'Full conservation pool elevation sits at 1,221.4 ft MSL; dead pool (below Hoover Dam lowest intake) is 895.0 ft MSL.',
      'Bureau of Reclamation Tier 1/2/3 shortage allocations are anchored around 1,075 ft, 1,050 ft, and 1,025 ft MSL January projections.',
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
          ['Full Pool (Spillway Crest)', '1,221.4 ft', 'Maximum design storage (~28.9M acre-feet); all historic marinas submerged to design depth'],
          ['Tier 1 Shortage Trigger', '1,075.0 ft', 'Lower Basin statutory delivery cuts begin for AZ, NV, and Mexico'],
          ['Current Conservation Range', '1,055–1,068 ft', 'Extended launch aprons open at Hemenway Harbor and Callville Bay; Echo Bay courtesy docks dry'],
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
        answer: 'Full pool on Lake Mead is 1,221.4 feet above mean sea level (MSL), which represents approximately 28.9 million acre-feet of storage when the reservoir reaches the Hoover Dam spillway crest.',
      },
      {
        question: 'Which Lake Mead boat ramps are open at lower water levels?',
        answer: 'Hemenway Harbor in Nevada and South Cove in Arizona maintain extended concrete aprons designed to operate well below 1,055 ft MSL, alongside Callville Bay Marina launches.',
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
];

export const GUIDES_BY_SLUG = new Map<string, FullGuide>(FULL_GUIDES.map(g => [g.slug, g]));
