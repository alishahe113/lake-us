export interface StateAgencyLink {
  name: string;
  url: string;
  role: string;
}

export interface StateGuideProfile {
  stateCode: string;
  watershedOverview: string;
  boatingAndAisRules: string;
  fishingAndAccessNotes: string;
  primaryAgencies: StateAgencyLink[];
  relatedGuideSlug?: string;
  faqs: { question: string; answer: string }[];
}

export const STATE_GUIDES: Record<string, StateGuideProfile> = {
  AL: {
    stateCode: 'AL',
    watershedOverview:
      'Alabama surface water is divided between the northern Tennessee River valley—regulated by the Tennessee Valley Authority (TVA) for flood storage, commercial barge lockage, and hydropower—and central Alabama Mobile Basin impoundments along the Coosa, Tallapoosa, Black Warrior, and Alabama rivers operated by Alabama Power and the U.S. Army Corps of Engineers. Because Alabama reservoirs sit in high-rainfall Appalachian foothills and Gulf coastal plains, winter flood-control drawdowns typically lower pools 3 to 6 feet from November through March before spring rains refill summer recreation levels.',
    boatingAndAisRules:
      'Operators born on or after January 1, 1954 must carry an Alabama Vessel Operator License issued through ALEA Marine Patrol. Mandatory aquatic invasive species (AIS) Clean, Drain, and Dry checks target hydrilla, Eurasian watermilfoil, and zebra mussels across Tennessee River locks.',
    fishingAndAccessNotes:
      'Alabama freshwater fishing licenses are managed by the Alabama DCNR Division of Wildlife and Freshwater Fisheries. Public paved launches operated by TVA, Alabama Power, and state parks provide year-round trailer access across Guntersville, Wheeler, Smith Lake, Martin, and Weiss.',
    relatedGuideSlug: 'best-kayaking-lakes-us',
    primaryAgencies: [
      { name: 'Tennessee Valley Authority (TVA) Lake Levels', url: 'https://www.tva.com/environment/lake-levels', role: 'Northern Alabama reservoir telemetry' },
      { name: 'Alabama Power Shorelines & Lakes', url: 'https://apcshorelines.com/', role: 'Coosa & Tallapoosa hydro pools' },
      { name: 'Alabama DCNR Wildlife & Freshwater Fisheries', url: 'https://www.outdooralabama.com/fishing/freshwater-fishing', role: 'Ramp directories & creel rules' },
    ],
    faqs: [
      {
        question: 'Which agency controls water levels on northern Alabama lakes?',
        answer: 'The Tennessee Valley Authority (TVA) regulates Lake Guntersville, Wheeler Lake, Pickwick Lake, and Wilson Lake along the Tennessee River corridor, while Alabama Power manages Smith Lake, Lake Martin, Logan Martin, and Weiss Lake.',
      },
      {
        question: 'When do Alabama lakes drop to winter pool?',
        answer: 'Most flood-control reservoirs in Alabama begin winter drawdown in September or October, holding lower flood-buffer elevations through February and refilling to full summer pool between April and May.',
      },
      {
        question: 'What is the deepest lake in Alabama?',
        answer: 'Lewis Smith Lake reaches approximately 264 feet deep near Smith Dam in Cullman and Walker counties, making it Alabama’s deepest reservoir.',
      },
      {
        question: 'Do you need a boating license in Alabama?',
        answer: 'Yes. Alabama requires vessel operators aged 12 and older to hold a valid Vessel Operator certification (ALEA Marine Patrol endorsement) to operate motorized watercraft on state waters.',
      },
      {
        question: 'Are public boat ramps open year-round in Alabama?',
        answer: 'Yes. Mild Gulf-influenced winters keep all major TVA and Alabama Power ramps ice-free year-round, though shallow upper-creek ramps require extra trim clearance during winter drawdowns.',
      },
    ],
  },
  AK: {
    stateCode: 'AK',
    watershedOverview:
      'Alaska contains more than three million natural lakes, glacial proglacial basins, and tundra thermokarst waters spanning over 12% of the state’s total surface area. Unlike dam-regulated Lower-48 reservoirs, major Alaskan water bodies such as Iliamna Lake, Lake Clark, and Kenai Lake rise primarily on late-spring snowpack melt (May–July) and glacial ablation through August. Freeze-up generally closes inland boat access from late October through May.',
    boatingAndAisRules:
      'All recreational boats on cold Alaskan lakes require Coast Guard-approved Type I/II/III PFDs and cold-water immersion readiness; water temperatures rarely exceed 54°F even in July. Strict state AIS regulations ban felt-soled waders and require watercraft decontamination to prevent Elodea spread.',
    fishingAndAccessNotes:
      'Alaska Department of Fish and Game regulates salmon runs and trophy resident char and rainbow trout seasons. Road-accessible boat ramps serve Kenai and Skilak lakes, while Lake Clark and Iliamna rely predominantly on floatplane or coastal river access.',
    primaryAgencies: [
      { name: 'USGS Alaska Water Science Center', url: 'https://waterdata.usgs.gov/ak/nwis/', role: 'River & glacial lake gauging' },
      { name: 'Alaska Dept. of Fish and Game', url: 'https://www.adfg.alaska.gov/', role: 'Sportfisheries & AIS rules' },
    ],
    faqs: [
      {
        question: 'What is the largest lake in Alaska?',
        answer: 'Iliamna Lake in southwest Alaska is the state’s largest lake, covering roughly 640,000 acres (1,000 square miles) and draining into Bristol Bay via the Kvichak River.',
      },
      {
        question: 'Can you drive a boat trailer to Lake Clark or Iliamna Lake?',
        answer: 'No highway connects to Lake Clark or Iliamna Lake; boats and visitors arrive via bush aircraft, floatplane, or seasonal barge transport. Road-accessible boating centers around Kenai Lake, Skilak Lake, and Eklutna Lake.',
      },
      {
        question: 'When do Alaskan lakes ice over?',
        answer: 'Interior and sub-arctic lakes freeze between late October and November and typically reach ice-out in mid-May to early June.',
      },
      {
        question: 'Why are Alaskan glacial lakes turquoise?',
        answer: 'Suspended "glacial flour"—microscopic ground quartz and silt washed down from melting icefields—scatters green and turquoise light wavelengths.',
      },
      {
        question: 'Are felt-soled waders banned in Alaska lakes?',
        answer: 'Yes. Alaska prohibits felt-soled wading boots in fresh water statewide to prevent transporting invasive aquatic organisms such as New Zealand mudsnails and Elodea.',
      },
    ],
  },
  AZ: {
    stateCode: 'AZ',
    watershedOverview:
      'Arizona lake hydrology spans two contrasting river systems: colossal Lower Colorado River mainstem reservoirs (Lake Mead, Lake Mohave, Lake Havasu) operated under federal U.S. Bureau of Reclamation storage rules, and Salt River Project (SRP) desert canyon impoundments northeast of Phoenix (Roosevelt, Saguaro, Canyon, Apache) plus Agua Fria storage at Lake Pleasant. SRP reservoirs capture Mogollon Rim winter snowmelt and late-summer monsoon storms, while Colorado River tailwaters run steady cool releases from Hoover, Davis, and Parker dams.',
    boatingAndAisRules:
      'Arizona Game and Fish enforces mandatory Clean, Drain, and Dry inspections at Colorado River ports to curb quagga mussels. Because desert lakes attract high-speed wake craft, Arizona strictly enforces no-wake shoreline zones, designated wake hours, and mandatory PFD rules for children 12 and under.',
    fishingAndAccessNotes:
      'Colorado River boundary waters (Mead, Mohave, Havasu) permit reciprocal AZ/NV or AZ/CA fishing licenses with appropriate stamps. High-country trout lakes on the Mogollon Rim (Woods Canyon, Show Low, Fool Hollow) experience mild spring drawdowns and occasional winter surface ice.',
    relatedGuideSlug: 'arizona-lake-levels',
    primaryAgencies: [
      { name: 'U.S. Bureau of Reclamation (Lower Colorado)', url: 'https://www.usbr.gov/lc/region/g4000/hourly/', role: 'Mead, Mohave & Havasu elevations' },
      { name: 'Salt River Project (SRP) Reservoir Report', url: 'https://streamflow.watershedconnection.com/Dwr', role: 'Roosevelt, Apache, Canyon & Saguaro % full' },
      { name: 'Arizona Game & Fish Department', url: 'https://www.azgfd.com/fishing-2/where-to-fish/', role: 'Ramp alerts & stocking reports' },
    ],
    faqs: [
      {
        question: 'Which reservoirs are tracked in the Salt River Project near Phoenix?',
        answer: 'SRP operates Theodore Roosevelt Lake, Apache Lake, Canyon Lake, and Saguaro Lake on the Salt River, alongside Horseshoe and Bartlett reservoirs on the Verde River.',
      },
      {
        question: 'Do Lake Mead and Lake Havasu fluctuate every summer?',
        answer: 'Lake Havasu stays within a tight 446–450 ft operating band for aqueduct diversion, whereas Lake Mead can shift multiple vertical feet each year depending on Upper Basin runoff and Glen Canyon releases.',
      },
      {
        question: 'Are quagga mussels present in Arizona lakes?',
        answer: 'Yes. Quagga mussels inhabit Lake Mead, Lake Mohave, Lake Havasu, and Lake Pleasant; boaters departing infested waters must drain bilges, pull drain plugs, and dry hulls thoroughly before launching elsewhere.',
      },
      {
        question: 'What is the largest lake entirely inside Arizona?',
        answer: 'Theodore Roosevelt Lake (18,000+ surface acres at full conservation pool) in Tonto National Forest is the largest lake located wholly within Arizona borders.',
      },
      {
        question: 'Can you boat year-round in Arizona?',
        answer: 'Yes. Desert reservoirs like Lake Pleasant, Saguaro, and Havasu stay 55°F–88°F year-round with active boating every month.',
      },
    ],
  },
  AR: {
    stateCode: 'AR',
    watershedOverview:
      'Arkansas reservoirs sit across two rugged mountain uplands: the Ouachita Mountains (Lake Ouachita, DeGray Lake, Lake Hamilton, Lake Greeson) and the Ozark Plateau (Beaver Lake, Bull Shoals Lake, Greers Ferry Lake, Norfork Lake). Managed by the U.S. Army Corps of Engineers Little Rock and Vicksburg districts and Entergy Hydro, these deep clear-water impoundments serve flood-control corridors across the White, Ouachita, and Little Red rivers.',
    boatingAndAisRules:
      'Anyone born on or after January 1, 1986 must hold an Arkansas Game and Fish Boater Education Card to operate motorboats of 10 horsepower or more. Arkansas emphasizes zebra mussel containment on the White River chain.',
    fishingAndAccessNotes:
      'Clear rocky shorelines make Arkansas famous for scuba diving (especially Lake Ouachita), spotted bass, striped bass, and winter walleye runs. Nearly all Corps reservoirs feature multiple free or $5 day-use concrete boat ramps open through winter.',
    primaryAgencies: [
      { name: 'USACE Little Rock District Lake Levels', url: 'https://www.swl.usace.army.mil/', role: 'Beaver, Bull Shoals, Norfork & Greers Ferry' },
      { name: 'USACE Vicksburg District', url: 'https://www.mvk.usace.army.mil/Missions/Recreation/Lake-Ouachita/', role: 'Ouachita & DeGray hydro data' },
      { name: 'Arkansas Game & Fish Commission', url: 'https://www.agfc.com/', role: 'Fishing forecasts & ramps' },
    ],
    faqs: [
      {
        question: 'What is the clearest lake in Arkansas?',
        answer: 'Lake Ouachita—completely bordered by Ouachita National Forest with no private shoreline homes—regularly achieves 20–30 ft underwater clarity, attracting scuba divers across the South.',
      },
      {
        question: 'What is the largest lake in Arkansas?',
        answer: 'Bull Shoals Lake spans roughly 45,440 surface acres across the Arkansas–Missouri state line, while Lake Ouachita (40,100 acres) is the largest lake located entirely within Arkansas.',
      },
      {
        question: 'Which agency regulates Beaver Lake and Greers Ferry Lake?',
        answer: 'The U.S. Army Corps of Engineers Little Rock District manages Beaver, Table Rock (upstream), Bull Shoals, Norfork, and Greers Ferry reservoirs.',
      },
      {
        question: 'Does Bull Shoals Lake freeze in winter?',
        answer: 'No. Main channels on Ozark and Ouachita reservoirs stay ice-free all winter, supporting winter trout tailwater fishing and deep vertical jigging.',
      },
      {
        question: 'Where can boaters launch at Lake Ouachita?',
        answer: 'Major public concrete ramps operate at Lake Ouachita State Park, Mountain Harbor Resort, Brady Mountain, Crystal Springs, and Spillway Recreation Area.',
      },
    ],
  },
  CA: {
    stateCode: 'CA',
    watershedOverview:
      'California lake levels reflect one of the most intensively engineered water systems in North America, connecting Sierra Nevada snowpack capture through the Central Valley Project (Bureau of Reclamation: Shasta, Folsom, New Melones, Millerton, San Luis) and the State Water Project (California DWR: Oroville, Castaic, Perris, Silverwood). Natural alpine graben lakes like Lake Tahoe (managed under the Truckee River Operating Agreement) and Clear Lake (North America’s oldest natural lake) coexist with desert saline terminal basins like Mono Lake and Salton Sea. Winter atmospheric rivers can spike flood pools dozens of feet in days, while summer agricultural irrigation steadily draws down foothill reservoirs from May through October.',
    boatingAndAisRules:
      'California requires boaters of motorized vessels to carry a California Boater Card (mandatory phase-in complete across ages). Quagga and zebra mussel prevention rules require mandatory pre-launch hull inspections and tamper-evident wire seals at Lake Tahoe (TRPA), Lake Berryessa, Folsom, Shasta, Cachuma, and Castaic.',
    fishingAndAccessNotes:
      'California Department of Fish and Wildlife (CDFW) stocks rainbow trout across foothill and alpine reservoirs while Warmwater spotted bass, kokanee salmon, and striped bass dominate Shasta, Oroville, Clear Lake, and New Melones. Watch low-water ramp extension announcements at CDEC during dry autumn cycles.',
    relatedGuideSlug: 'california-lake-levels',
    primaryAgencies: [
      { name: 'California Data Exchange Center (CDEC)', url: 'https://cdec.water.ca.gov/reservoir.html', role: 'Real-time storage & % capacity for 45+ reservoirs' },
      { name: 'U.S. Bureau of Reclamation Mid-Pacific', url: 'https://www.usbr.gov/mp/cvo/', role: 'Shasta, Folsom, Trinity & Berryessa' },
      { name: 'California Division of Boating & Waterways', url: 'https://dbw.parks.ca.gov/', role: 'Boater Card & AIS rules' },
    ],
    faqs: [
      {
        question: 'Where do official California reservoir water levels come from?',
        answer: 'Daily elevations, storage in acre-feet, and historical % average come directly from the California Department of Water Resources California Data Exchange Center (CDEC) and U.S. Bureau of Reclamation.',
      },
      {
        question: 'What is the largest reservoir in California?',
        answer: 'Shasta Lake is California’s largest reservoir by volume (4.55 million acre-feet capacity) and spans 30,000 acres, followed by Lake Oroville (3.54 million acre-feet).',
      },
      {
        question: 'Do California reservoirs require mussel inspections?',
        answer: 'Yes. Lake Tahoe, Cachuma, Casitas, Big Bear, Folsom, Berryessa, and most Southern California State Water Project lakes enforce mandatory vessel inspections and drying periods.',
      },
      {
        question: 'Which California lakes stay open for winter fishing?',
        answer: 'Lake Tahoe never freezes, and Central Valley foothill reservoirs (Shasta, Oroville, Folsom, Berryessa, Clear Lake) stay open all winter for spotted bass and trout.',
      },
      {
        question: 'What is the deepest lake in California?',
        answer: 'Lake Tahoe reaches a maximum depth of 1,645 feet along the California–Nevada border, making it California’s deepest lake and the second deepest in the United States.',
      },
    ],
  },
  CO: {
    stateCode: 'CO',
    watershedOverview:
      'Colorado spans the Continental Divide, feeding the Colorado, Gunnison, Arkansas, South Platte, and Rio Grande headwaters through high-elevation snowpack reservoirs. Major impoundments—including Blue Mesa Reservoir (Colorado’s largest body of water within state lines), Lake Granby, Dillon Reservoir, and Horsetooth Reservoir—experience sharp seasonal elevation swings between June snowmelt peak and autumn irrigation deliveries.',
    boatingAndAisRules:
      'Colorado Parks and Wildlife (CPW) operates mandatory Aquatic Nuisance Species (ANS) boat inspection stations at nearly every trailered ramp across the state; trailered boats cannot launch before passing seal verification.',
    fishingAndAccessNotes:
      'Alpine reservoirs sit between 5,000 and 9,500 ft MSL, creating intense afternoon thunderstorm squalls and freezing surface ice from December through April (supporting prized lake trout and kokanee ice fishing).',
    primaryAgencies: [
      { name: 'U.S. Bureau of Reclamation Upper Colorado', url: 'https://www.usbr.gov/uc/water/', role: 'Blue Mesa, Granby & Navajo storage' },
      { name: 'Colorado Parks & Wildlife (CPW)', url: 'https://cpw.state.co.us/thingstodo/Pages/Boating.aspx', role: 'Mandatory ANS ramp inspection hours' },
    ],
    faqs: [
      {
        question: 'What is the largest lake entirely inside Colorado?',
        answer: 'Blue Mesa Reservoir near Gunnison covers roughly 14,704 acres (9,180 acres at common operating level) and 96 miles of shoreline, making it Colorado’s largest water body.',
      },
      {
        question: 'Are ANS boat inspections mandatory in Colorado?',
        answer: 'Yes. Motorized and trailered vessels must pass a Colorado Parks and Wildlife Aquatic Nuisance Species inspection prior to launching.',
      },
      {
        question: 'When do high-country Colorado lakes thaw?',
        answer: 'Reservoirs above 7,500 feet (Blue Mesa, Lake Granby, Dillon, Eleven Mile) typically reach ice-out between late April and late May.',
      },
      {
        question: 'Is swimming permitted in Denver-area reservoirs like Dillon?',
        answer: 'Dillon Reservoir prohibits swimming and body-contact watersports due to cold alpine shock hazards (summer water ~55°F) and municipal drinking rules, whereas Pueblo and Chatfield reservoirs allow designated beaches.',
      },
      {
        question: 'How high above sea level is Lake Granby?',
        answer: 'Lake Granby sits at 8,280 feet MSL within Arapaho National Recreation Area.',
      },
    ],
  },
  CT: {
    stateCode: 'CT',
    watershedOverview:
      'Connecticut lakes reflect Pleistocene glacial scour supplemented by early 20th-century hydroelectric impoundments along the Housatonic River watershed. Candlewood Lake—America’s first pumped-storage hydro reservoir—anchors western Connecticut recreation alongside natural Lake Waramaug, Bantam Lake, and Lake Zoar.',
    boatingAndAisRules:
      'Operators of motorized vessels or sailboats >= 19.5 ft must hold a Connecticut Safe Boating Certificate issued by CT DEEP. An invasive species aquatic Conservation Stamp is embedded in vessel registrations.',
    fishingAndAccessNotes:
      'CT DEEP Fisheries Division maintains paved state launches on Candlewood, Bantam, Zoar, and Lillinonah with seasonal trout stocking and catch-and-release bass tournament permits.',
    primaryAgencies: [
      { name: 'Connecticut DEEP Boating & Launches', url: 'https://portal.ct.gov/deep/boating', role: 'Public launch status & safety laws' },
      { name: 'FirstLight Power Hydro Operations', url: 'https://www.firstlightpower.com/', role: 'Candlewood, Zoar & Lillinonah levels' },
    ],
    faqs: [
      {
        question: 'What is the largest lake in Connecticut?',
        answer: 'Candlewood Lake spans 5,420 acres across five Litchfield and Fairfield county towns, ranking as Connecticut’s largest lake.',
      },
      {
        question: 'What is the largest natural lake in Connecticut?',
        answer: 'Bantam Lake in Litchfield and Morris covers approximately 947 acres, making it the largest natural freshwater lake in Connecticut.',
      },
      {
        question: 'Does Candlewood Lake lower its water level in winter?',
        answer: 'Yes. FirstLight Power performs a regulated winter drawdown (alternating shallow vs. deep cycles in different years) to control invasive Eurasian watermilfoil and protect docks from ice expansion.',
      },
      {
        question: 'Do you need a boating certificate in Connecticut?',
        answer: 'Yes. Connecticut law requires a Safe Boating Certificate for all motorized vessels regardless of engine size.',
      },
      {
        question: 'Are Zebra Mussels a threat in Candlewood Lake?',
        answer: 'Yes. Candlewood sits adjacent to the Housatonic River system; Clean, Drain, and Dry protocols are actively enforced at Squantz Cove and Lattins Cove launches.',
      },
    ],
  },
  DE: {
    stateCode: 'DE',
    watershedOverview:
      'Located on the flat Atlantic Coastal Plain and Piedmont border, Delaware’s freshwater lakes consist predominantly of historic 18th- and 19th-century millponds and state-park conservation impoundments such as Lums Pond, Silver Lake (Dover), Killens Pond, and Trap Pond (famous for the northernmost natural baldcypress stand in the U.S.).',
    boatingAndAisRules:
      'Motorized vessels require Delaware DNREC registration; electric-motor-only or idle-speed horsepower limits apply on most inland state park ponds.',
    fishingAndAccessNotes:
      'Warm shallow depths (6–15 ft) nurture thriving largemouth bass, chain pickerel, black crappie, and bluegill populations with accessible kayak launches.',
    primaryAgencies: [
      { name: 'Delaware DNREC Division of Parks & Recreation', url: 'https://destateparks.com/', role: 'State park ponds & ramp rules' },
      { name: 'USGS Delaware Water Science Center', url: 'https://waterdata.usgs.gov/de/nwis/', role: 'Stream & pond gauges' },
    ],
    faqs: [
      {
        question: 'What is the largest freshwater lake in Delaware?',
        answer: 'Lums Pond near Bear in New Castle County covers roughly 189–200 acres, making it Delaware’s largest freshwater pond.',
      },
      {
        question: 'Are gas boat motors allowed on Lums Pond?',
        answer: 'No. Only electric trolling motors, kayaks, canoes, and non-motorized paddlecraft are allowed on Lums Pond and Trap Pond.',
      },
      {
        question: 'Where can you kayak through cypress trees in Delaware?',
        answer: 'Trap Pond State Park near Laurel preserves the northernmost natural stand of baldcypress trees in the eastern United States.',
      },
      {
        question: 'What fish species live in Delaware freshwater lakes?',
        answer: 'Largemouth bass, chain pickerel, bluegill, crappie, and channel catfish populate Lums Pond, Killens Pond, and Silver Lake.',
      },
      {
        question: 'Do you need a freshwater fishing license in Delaware?',
        answer: 'Anglers aged 16 to 64 must carry a Delaware General Fishing License issued by DNREC.',
      },
    ],
  },
  FL: {
    stateCode: 'FL',
    watershedOverview:
      'Florida possesses more than 30,000 named lakes, predominantly formed by ancient limestone sinkhole dissolution across the Central Florida Karst Ridge and the shallow basin of Lake Okeechobee (467,200 acres). Managed by five regional Water Management Districts (South Florida, St. Johns River, Southwest Florida, Suwannee, and Northwest Florida) plus the U.S. Army Corps of Engineers Jacksonville District along the Herbert Hoover Dike, Florida water levels peak following summer tropical rainstorms (July–October) and recede gently during the dry winter season (December–May).',
    boatingAndAisRules:
      'Anyone born on or after January 1, 1988 must carry a Florida Boater Safety Education ID card for boats of 10 horsepower or more. Shallow weed beds and hydrilla mats require watchful navigation channels and aquatic weed-cleaning at boat ramps.',
    fishingAndAccessNotes:
      'Florida FWC manages year-round trophy largemouth bass lakes including Lake Okeechobee, Kissimmee Chain (Tohopekaliga & Kissimmee), Rodman Reservoir, and Harris Chain, with hundreds of paved county and wildlife agency ramps.',
    relatedGuideSlug: 'florida-lake-levels',
    primaryAgencies: [
      { name: 'USACE Jacksonville District (Lake Okeechobee)', url: 'https://w3.saj.usace.army.mil/h2o/reports/r-lakeo.html', role: 'Herbert Hoover Dike & Okeechobee gauge' },
      { name: 'South Florida Water Management District (SFWMD)', url: 'https://www.sfwmd.gov/', role: 'Kissimmee Chain & South FL levels' },
      { name: 'Florida FWC Freshwater Fishing & Ramps', url: 'https://myfwc.com/fishing/freshwater/', role: 'Ramp finder & bass regulations' },
    ],
    faqs: [
      {
        question: 'How many lakes are in Florida?',
        answer: 'Florida contains over 30,000 named natural sinkhole lakes and freshwater basins, concentrated heavily along the central ridge and Kissimmee watershed.',
      },
      {
        question: 'What is the target water level range for Lake Okeechobee?',
        answer: 'The U.S. Army Corps of Engineers manages Lake Okeechobee roughly between 12.5 ft and 15.5 ft NGVD29 depending on hurricane season flood-control storage targets.',
      },
      {
        question: 'Are there alligators in Florida freshwater lakes?',
        answer: 'Yes. American alligators inhabit virtually all warm Florida freshwater lakes; always exercise caution along marsh edges, avoid feeding wildlife, and keep pets clear of waterlines.',
      },
      {
        question: 'Which lakes make up the Kissimmee Chain of Lakes?',
        answer: 'The Kissimmee Chain connects East Lake Tohopekaliga, Lake Tohopekaliga, Cypress Lake, Lake Hatchineha, and Lake Kissimmee south toward Lake Okeechobee.',
      },
      {
        question: 'Is Lake Okeechobee deep?',
        answer: 'No. Despite covering ~730 square miles, Lake Okeechobee has a mean depth of roughly 9 feet and maximum basin depth around 12–14 feet.',
      },
    ],
  },
  GA: {
    stateCode: 'GA',
    watershedOverview:
      'Georgia has few large natural lakes outside the Okefenokee Swamp, relying instead on major federal and utility-owned Piedmont river reservoirs across the Chattahoochee, Savannah, Coosa, and Oconee watersheds. The U.S. Army Corps of Engineers operates Lake Lanier (Buford Dam), Lake Allatoona, West Point Lake, Lake Hartwell, Clarks Hill (J. Strom Thurmond), and Lake Seminole, while Georgia Power operates Lake Oconee and Lake Sinclair. Multi-state water allocation compacts frequently drive summer-to-winter drawdowns of 3 to 11 vertical feet.',
    boatingAndAisRules:
      'Georgia DNR enforces mandatory Boater Education for operators born on or after January 1, 1998. Summer weekend boating congestion on Lanier and Allatoona requires strict night-navigation light enforcement and wake-boat shoreline buffers.',
    fishingAndAccessNotes:
      'Striped bass, spotted bass, hybrid bass, and shoal bass thrive across deep clay-point reservoirs. USACE and Georgia State Parks operate paved multi-lane launches open 365 days a year.',
    relatedGuideSlug: 'georgia-lake-levels',
    primaryAgencies: [
      { name: 'USACE Mobile District Reservoir Data', url: 'https://water.sam.usace.army.mil/', role: 'Lanier, Allatoona, West Point & Seminole' },
      { name: 'USACE Savannah District Lake Levels', url: 'https://water.sas.usace.army.mil/cf/lakeLevels.cfm', role: 'Hartwell, Russell & Thurmond' },
      { name: 'Georgia Power Lakes', url: 'https://georgiapowerlakes.com/', role: 'Oconee, Sinclair, Jackson & Rabun' },
    ],
    faqs: [
      {
        question: 'What is the full pool elevation of Lake Lanier?',
        answer: 'Lake Lanier summer full pool is 1,071.0 feet above mean sea level (MSL), dropping to a 1,070.0 ft winter guide curve.',
      },
      {
        question: 'What is the largest lake entirely inside Georgia?',
        answer: 'Lake Sidney Lanier (~37,924 acres) is the largest lake wholly inside Georgia, while Clarks Hill (Lake Strom Thurmond, ~71,000 acres) and Lake Hartwell (~56,000 acres) are larger border reservoirs shared with South Carolina.',
      },
      {
        question: 'Why does Lake Allatoona drop so much in winter?',
        answer: 'USACE lowers Lake Allatoona roughly 17 feet each autumn (from 840 ft summer pool to 823 ft winter pool) to reserve winter flood-control capacity along the Etowah River above Rome.',
      },
      {
        question: 'Does Georgia require a fishing license on USACE lakes?',
        answer: 'Yes. Georgia residents and visitors age 16+ need a valid Georgia DNR fishing license; reciprocal agreements apply along Savannah River border reservoirs with South Carolina.',
      },
      {
        question: 'Do Georgia reservoirs freeze over in winter?',
        answer: 'No. Major Piedmont and Coastal Plain reservoirs stay open and boatable all winter, with surface water temperatures generally remaining between 45°F and 55°F.',
      },
    ],
  },
  HI: {
    stateCode: 'HI',
    watershedOverview:
      'Porous volcanic basalt geology means Hawaii has very few natural permanent lakes. Its most famous natural body is Lake Waiau—an ancient sacred volcanic cinder cone tarn perched at 13,020 feet on Mauna Kea sealed by permafrost—while navigable inland freshwater basins consist largely of historic plantation-era reservoirs such as Lake Wilson (Wahiawa Reservoir) on Oahu and Waita Reservoir on Kauai.',
    boatingAndAisRules:
      'State boating and shoreline management is overseen by the Hawaii DLNR Division of Boating and Ocean Recreation (DOBOR). Lake Waiau strictly prohibits watercraft and wading to preserve its sacred cultural integrity; Wahiawa Public Fishing Area allows small trailer boats under speed-limit rules.',
    fishingAndAccessNotes:
      'Wahiawa Reservoir offers world-famous warmwater peacock bass, smallmouth bass, and red devil cichlid angling managed through the DLNR Public Fishing Area boat ramp.',
    primaryAgencies: [
      { name: 'Hawaii DLNR Division of Aquatic Resources', url: 'https://dlnr.hawaii.gov/dar/fishing/fishing-in-hawaii/freshwater-fishing/', role: 'Wahiawa Reservoir & freshwater permits' },
      { name: 'USGS Pacific Islands Water Science Center', url: 'https://waterdata.usgs.gov/hi/nwis/', role: 'Island hydrologic monitoring' },
    ],
    faqs: [
      {
        question: 'What is the largest lake or reservoir in Hawaii?',
        answer: 'Waita Reservoir on Kauai (approx. 424 acres) and Wahiawa Reservoir / Lake Wilson on Oahu (approx. 300+ acres) are the state’s largest inland freshwater impoundments.',
      },
      {
        question: 'Can you boat on Lake Waiau on the Big Island?',
        answer: 'No. Lake Waiau at 13,020 ft on Mauna Kea is culturally sacred in Hawaiian tradition and strictly protected—no boats, kayaks, or swimming are allowed.',
      },
      {
        question: 'Where can you go freshwater bass fishing in Hawaii?',
        answer: 'Lake Wilson (Wahiawa Reservoir) on Oahu is Hawaii’s premier freshwater sportfishery, stocked with peacock bass, largemouth bass, and smallmouth bass.',
      },
      {
        question: 'Do you need a freshwater fishing license in Hawaii?',
        answer: 'Yes. Hawaii DLNR requires a Freshwater Game Fishing License to fish in Wahiawa Reservoir and regulated public freshwater areas.',
      },
      {
        question: 'Why does Hawaii have so few natural lakes?',
        answer: 'Young porous volcanic shield basalts allow rainwater to percolate straight down into underground aquifers rather than pooling into large surface lakes.',
      },
    ],
  },
  ID: {
    stateCode: 'ID',
    watershedOverview:
      'Idaho hydrology splits between glacially carved northern Panhandle fjords (Lake Pend Oreille, Priest Lake, Lake Coeur d’Alene—some exceeding 1,150 feet deep) and Snake River Plain irrigation and hydroelectric impoundments across southern Idaho (American Falls Reservoir, Cascade, Bear Lake). Spring snowpack melt swells Panhandle basins between May and June before USACE and Avista dam operations guide them to stable summer recreation pools.',
    boatingAndAisRules:
      'Idaho Parks and Recreation enforces a mandatory Invasive Species Sticker and roadside boat checkstations statewide—all out-of-state and trailered boats must stop at open watercraft inspection stations to block quagga and zebra mussels.',
    fishingAndAccessNotes:
      'Trophy Gerrard rainbow trout, kokanee salmon, bull trout (catch-and-release), and smallmouth bass sustain year-round fisheries across deep cold northern waters.',
    primaryAgencies: [
      { name: 'Idaho Department of Fish and Game', url: 'https://idfg.idaho.gov/', role: 'Fisheries & public boat access' },
      { name: 'USACE Seattle District (Albeni Falls)', url: 'https://www.nws.usace.army.mil/', role: 'Lake Pend Oreille flood/elevation control' },
    ],
    faqs: [
      {
        question: 'What is the deepest lake in Idaho?',
        answer: 'Lake Pend Oreille in northern Idaho reaches 1,150–1,158 feet deep, ranking 5th deepest in the United States and hosting U.S. Navy acoustic submarine tests.',
      },
      {
        question: 'Does Idaho require an invasive species boat sticker?',
        answer: 'Yes. Motorized and non-motorized watercraft launched in Idaho must display a current Idaho Invasive Species Fund sticker and stop at all open highway inspection stations.',
      },
      {
        question: 'How deep is Lake Coeur d’Alene?',
        answer: 'Lake Coeur d’Alene reaches a maximum depth of approximately 220 feet across its 31,500-acre glacially scoured basin.',
      },
      {
        question: 'Does Lake Pend Oreille freeze completely in winter?',
        answer: 'Rarely. Shallow protected bays such as Denton Slough and Sandpoint shoreline ice over, while the massive 1,150-foot main body usually stays open year-round.',
      },
      {
        question: 'Where is Bear Lake located?',
        answer: 'Bear Lake straddles the southeastern Idaho–northern Utah state border, sharing public beaches and boat launches in both states.',
      },
    ],
  },
  IL: {
    stateCode: 'IL',
    watershedOverview:
      'Illinois lake recreation is anchored along 63 miles of urban and dune shoreline on Lake Michigan (Chicago harbors, Waukegan, Winnetka), balanced inland by large USACE prairie flood-control reservoirs (Carlyle Lake, Lake Shelbyville, Rend Lake) and glacial Chain O’Lakes waters in Lake and McHenry counties.',
    boatingAndAisRules:
      'Operators born on or after January 1, 1998 must carry an Illinois DNR Boating Safety Certificate for craft over 10 horsepower. Lake Michigan harbor launches require federal flares and cold-water awareness.',
    fishingAndAccessNotes:
      'Carlyle Lake ranks as the Midwest’s premier inland sailing regatta reservoir, while Lake Michigan salmon trolling and Rend Lake crappie angling lead state fishing licenses.',
    relatedGuideSlug: 'lake-michigan-wind-forecast-by-city',
    primaryAgencies: [
      { name: 'USACE St. Louis District', url: 'https://www.mvs.usace.army.mil/', role: 'Carlyle, Shelbyville & Rend Lake' },
      { name: 'Illinois DNR Boating & Fisheries', url: 'https://dnr.illinois.gov/', role: 'Harbor & inland ramp directories' },
    ],
    faqs: [
      {
        question: 'What is the largest inland lake entirely inside Illinois?',
        answer: 'Carlyle Lake on the Kaskaskia River covers approximately 26,000 acres, making it the largest man-made reservoir wholly within Illinois.',
      },
      {
        question: 'Why is Carlyle Lake popular for sailboats?',
        answer: 'Carlyle’s wide flat prairie basin catches steady unobstructed southerly breezes, creating ideal inland keelboat and dinghy racing conditions.',
      },
      {
        question: 'What are the Chain O’Lakes in Illinois?',
        answer: 'The Fox River Chain O’Lakes encompasses 15 connected natural glacial lakes in northern Illinois including Pistakee, Fox, Nippersink, and Grass lakes.',
      },
      {
        question: 'Are there horsepower limits on Illinois state lakes?',
        answer: 'Major Corps lakes (Carlyle, Shelbyville, Rend) have no horsepower cap, though smaller IDNR conservation lakes frequently restrict boats to 10–25 HP or electric-only.',
      },
      {
        question: 'When does Lake Michigan Chicago harbor salmon fishing peak?',
        answer: 'Spring nearshore coho trolling runs April–May, while offshore Chinook and steelhead peak July–September before autumn river staging.',
      },
    ],
  },
  IN: {
    stateCode: 'IN',
    watershedOverview:
      'Indiana splits cleanly into two freshwater zones: northern glacial kettle lakes left by the Wisconsin ice sheet (Lake Wawasee, Lake Maxinkuckee, Tippecanoe Lake) plus Lake Michigan port waters (Michigan City, Hammond), and south-central USACE valley reservoirs including Monroe Lake, Patoka Lake, and Brookville Lake.',
    boatingAndAisRules:
      'Indiana DNR requires valid boat registration, a Lake & River Enhancement (LARE) invasive species decal, and a driver’s license or DNR boater card for operators 15 and older.',
    fishingAndAccessNotes:
      'Clear northern kettle lakes offer great summer bluegill, northern pike, and bass habitat, while Lake Michigan tributaries yield record steelhead and coho salmon.',
    primaryAgencies: [
      { name: 'Indiana DNR Division of Fish & Wildlife', url: 'https://www.in.gov/dnr/fish-and-wildlife/', role: 'Where to fish & ramp directory' },
      { name: 'USACE Louisville District', url: 'https://www.lrl.usace.army.mil/', role: 'Monroe, Patoka & Brookville levels' },
    ],
    faqs: [
      {
        question: 'What is the largest lake in Indiana?',
        answer: 'Monroe Lake (Lake Monroe) near Bloomington spans 10,750 acres, making it the largest inland body of water in Indiana, while Lake Wawasee (3,048 acres) is its largest natural lake.',
      },
      {
        question: 'What is the deepest natural lake in Indiana?',
        answer: 'Tippecanoe Lake in Kosciusko County reaches 123 feet deep, making it Indiana’s deepest natural glacial lake.',
      },
      {
        question: 'Is Lake Michigan accessible for boaters in Indiana?',
        answer: 'Yes—public ramps and marinas operate at Washington Park (Michigan City), Portage Lakefront, East Chicago Marina, and Hammond Marina.',
      },
      {
        question: 'When is ice fishing safe in northern Indiana?',
        answer: 'Glacial lakes in Kosciusko and Steuben counties typically freeze safely from mid-January through late February during cold winters (verify >=4 inches clear ice).',
      },
      {
        question: 'Do Indiana state reservoir passes apply at Patoka and Monroe?',
        answer: 'Yes. Indiana State Park Annual Entrance Permits and motorized Lake Permits cover day use at Paynetown, Fairfax, and Patoka ramps.',
      },
    ],
  },
  IA: {
    stateCode: 'IA',
    watershedOverview:
      'Iowa lakes feature two iconic systems: the glacially scoured Iowa Great Lakes chain along the Minnesota border (Spirit Lake, West Okoboji, East Okoboji—known for blue-water clarity over limestone gravel) and massive federal U.S. Army Corps of Engineers river flood-control reservoirs across central and southern Iowa (Lake Red Rock, Saylorville Lake, Rathbun Lake, Coralville Lake).',
    boatingAndAisRules:
      'Iowa DNR mandates Clean, Drain, Dry inspection rules with mandatory drain-plug removal during road transport. Youth operators aged 12–17 require an Iowa Boater Education Certificate for boats over 10 horsepower.',
    fishingAndAccessNotes:
      'West Okoboji and Spirit Lake lead the state in trophy walleye, yellow perch, and winter clear-ice spearing/jigging, while Rathbun and Red Rock dominate white bass, crappie, and channel catfish.',
    primaryAgencies: [
      { name: 'Iowa DNR Lake & Pond Directory', url: 'https://www.iowadnr.gov/Fishing/Where-to-Fish/Lakes-Ponds-Rivers', role: 'Contour maps & ramp alerts' },
      { name: 'USACE Rock Island District', url: 'https://www.mvr.usace.army.mil/', role: 'Red Rock, Saylorville & Coralville levels' },
    ],
    faqs: [
      {
        question: 'What is the deepest natural lake in Iowa?',
        answer: 'West Okoboji Lake reaches 134–136 feet deep, making it Iowa’s deepest natural blue-water glacial lake.',
      },
      {
        question: 'What is the largest reservoir in Iowa?',
        answer: 'Lake Red Rock on the Des Moines River spans ~15,250 acres at conservation pool (and up to 65,000+ acres during flood pool), ahead of Rathbun Lake (~11,000 acres).',
      },
      {
        question: 'Do Iowa reservoirs fluctuate during spring snowmelt?',
        answer: 'Yes. Corps flood-control lakes like Saylorville, Coralville, and Red Rock can rise 10–30 vertical feet during heavy spring rains to protect downstream cities.',
      },
      {
        question: 'Are wake boats allowed on West Okoboji?',
        answer: 'Yes, though Iowa DNR strictly enforces 300-ft distance buffers off shore and public swim beaches plus no-wake speeds after sunset.',
      },
      {
        question: 'When does Okoboji freeze for ice fishing?',
        answer: 'Spirit Lake and East Okoboji typically freeze by mid-December, while deeper West Okoboji often takes until late December or early January.',
      },
    ],
  },
  KS: {
    stateCode: 'KS',
    watershedOverview:
      'Almost all large lakes in Kansas are federal multi-purpose reservoirs constructed across the Republican, Smoky Hill, Kansas, Verdigris, and Neosho river basins by the U.S. Army Corps of Engineers and Bureau of Reclamation. Milford Lake, Tuttle Creek, Perry, Wilson, and El Dorado provide vital flood buffers, municipal storage, and open-prairie recreation.',
    boatingAndAisRules:
      'Wide open Kansas lakes sit exposed to strong Great Plains southerly winds—small-craft caution applies regularly when sustained winds pass 15 mph. Kansas Wildlife & Parks requires boater education for operators aged 12–20.',
    fishingAndAccessNotes:
      'Milford Lake and El Dorado are nationally renowned for trophy blue catfish and wiper hybrids, while Wilson Reservoir offers remarkably clear limestone waters.',
    primaryAgencies: [
      { name: 'USACE Kansas City District', url: 'https://www.nwk.usace.army.mil/', role: 'Milford, Perry, Tuttle Creek & Wilson gauges' },
      { name: 'Kansas Dept. of Wildlife & Parks', url: 'https://ksoutdoors.com/', role: 'Ramp conditions & AIS alerts' },
    ],
    faqs: [
      {
        question: 'What is the largest lake in Kansas?',
        answer: 'Milford Lake near Junction City covers 15,709 acres with 163 miles of shoreline, ranking as Kansas’s largest reservoir.',
      },
      {
        question: 'What is the clearest lake in Kansas?',
        answer: 'Wilson Lake in central Kansas sits in rugged Dakota sandstone bluffs with unusually clear water compared to turbid prairie impoundments.',
      },
      {
        question: 'Why are Kansas lakes often windy?',
        answer: 'Flat surrounding prairie topography leaves reservoirs exposed to persistent plains winds; always check gust speeds before launching small boats or kayaks.',
      },
      {
        question: 'Are zebra mussels in Kansas lakes?',
        answer: 'Yes. Milford, Perry, El Dorado, and Cheney hold established zebra mussel populations; draining livewells and pulling plugs at the ramp is required by state law.',
      },
      {
        question: 'Do Kansas State Parks require vehicle permits at ramps?',
        answer: 'Many ramps sit inside Kansas State Parks requiring a daily/annual vehicle park pass, while adjacent USACE day-use ramps accept America the Beautiful or USACE passes.',
      },
    ],
  },
  KY: {
    stateCode: 'KY',
    watershedOverview:
      'Kentucky features giant federal river impoundments built across the Tennessee, Cumberland, Green, and Kentucky river basins—highlighted by Kentucky Lake (160,309 acres—largest artificial lake east of the Mississippi), Lake Barkley, Lake Cumberland, and Dale Hollow. TVA and USACE Nashville/Louisville districts execute steep 5-to-25-foot winter drawdowns to absorb winter and spring Ohio Valley rainfall.',
    boatingAndAisRules:
      'Kentucky Fish & Wildlife enforces boater education for operators aged 12–17 and requires Coast Guard PFD compliance within dam tailwater danger zones below Wolf Creek and Kentucky dams.',
    fishingAndAccessNotes:
      'Lake Cumberland is the world houseboating capital, while Kentucky Lake & Barkley host national crappie, bass, and Great Loop yacht traffic along Land Between the Lakes.',
    primaryAgencies: [
      { name: 'USACE Nashville District', url: 'https://www.lrn.usace.army.mil/', role: 'Cumberland, Barkley & Dale Hollow' },
      { name: 'TVA Lake Info (Kentucky Dam)', url: 'https://www.tva.com/environment/lake-levels/kentucky', role: 'Kentucky Lake gauge & spillways' },
      { name: 'Kentucky Dept. of Fish & Wildlife', url: 'https://fw.ky.gov/', role: 'Boat ramp finder & silver carp alerts' },
    ],
    faqs: [
      {
        question: 'What is the largest lake in Kentucky?',
        answer: 'Kentucky Lake spans 160,309 acres across western Kentucky and Tennessee, making it the largest man-made lake by area in the eastern United States.',
      },
      {
        question: 'When does Lake Cumberland drop to winter pool?',
        answer: 'Lake Cumberland typically draws down from its 723 ft summer conservation guide curve toward ~680–690 ft winter flood storage between September and December.',
      },
      {
        question: 'Are Kentucky Lake and Lake Barkley connected?',
        answer: 'Yes. A free-flowing 1.75-mile navigation canal near Grand Rivers joins Kentucky Lake and Lake Barkley at the northern end of Land Between the Lakes.',
      },
      {
        question: 'Where is the world-record smallmouth bass from?',
        answer: 'Dale Hollow Lake on the Kentucky–Tennessee border produced the 11 lb 15 oz all-tackle world record smallmouth bass.',
      },
      {
        question: 'Can you cruise the Great Loop through Kentucky?',
        answer: 'Yes. Recreational cruisers routinely traverse Kentucky Lake and Lake Barkley between the Ohio River and the Tennessee-Tombigbee Waterway.',
      },
    ],
  },
  LA: {
    stateCode: 'LA',
    watershedOverview:
      'Louisiana lakes bridge two dramatically different worlds: massive Sabine and Red River freshwater border/inland reservoirs (Toledo Bend at 185,000 acres, Caddo Lake, Lake D’Arbonne) and brackish Gulf estuarine lakes led by 400,000-acre Lake Pontchartrain beside New Orleans. Tidal passes through The Rigolets drive gentle water swings on Pontchartrain, while rainfall controls Sabine River storage at Toledo Bend.',
    boatingAndAisRules:
      'Toledo Bend features vast flooded pine stumps outside marked boat lanes—always follow red/green buoyed corridors and watch submerged timber when water sits below 170 ft MSL. Mandatory boater education applies to those born after January 1, 1984.',
    fishingAndAccessNotes:
      'Louisiana Wildlife and Fisheries honors reciprocal Sabine River / Toledo Bend border licensing with Texas. Caddo Lake offers legendary cypress paddling mazes and giant largemouth bass.',
    primaryAgencies: [
      { name: 'Sabine River Authority (Toledo Bend)', url: 'https://srala-toledo.com/', role: 'Toledo Bend elevation & generator schedule' },
      { name: 'Louisiana Dept. of Wildlife & Fisheries', url: 'https://www.wlf.louisiana.gov/', role: 'Freshwater launches & AIS (giant salvinia)' },
    ],
    faqs: [
      {
        question: 'What is the largest lake in Louisiana?',
        answer: 'Lake Pontchartrain is the largest water body by surface area (~400,000 acres, though technically a brackish tidal estuary), while Toledo Bend (185,000 acres shared with Texas) is the largest freshwater reservoir.',
      },
      {
        question: 'Is Toledo Bend safe for fast boats outside the boat lanes?',
        answer: 'No. Much of Toledo Bend was flooded over standing East Texas/Louisiana timber; operators should idle outside marked main channels whenever water drops below 170 ft MSL.',
      },
      {
        question: 'Do you need a Texas or Louisiana license on Toledo Bend?',
        answer: 'Either a valid Louisiana or Texas freshwater license is honored across boundary waters on Toledo Bend and Caddo Lake.',
      },
      {
        question: 'What invasive plant threatens Louisiana bayou lakes?',
        answer: 'Giant salvinia spreads rapidly across shallow cypress lakes; clean trailers and boat bunks thoroughly after leaving boat ramps.',
      },
      {
        question: 'Is Lake Pontchartrain freshwater or saltwater?',
        answer: 'Lake Pontchartrain is brackish, blending Gulf saltwater through Chef Menteur Pass and the Rigolets with freshwater inflows from Tangipahoa and Tchefuncte rivers.',
      },
    ],
  },
  ME: {
    stateCode: 'ME',
    watershedOverview:
      'Maine hosts over 6,000 glacial lakes and ponds, anchored by vast northern wilderness waters—Moosehead Lake (75,451 acres), Sebago Lake (Maine’s deepest and 2nd largest, supplying Greater Portland drinking water), Chesuncook Lake, and Rangeley Lake. Brookfield Renewable and regional water districts regulate outflow dams for Penobscot and Kennebec hydropower and municipal protection.',
    boatingAndAisRules:
      'Maine requires an invasive Milfoil / Lake & River Protection Sticker on all motorized watercraft launched in state inland waters. Courtesy boat inspectors inspect trailers at major ramps across Sebago and Moosehead.',
    fishingAndAccessNotes:
      'Maine Inland Fisheries & Wildlife maintains cold-water landlocked Atlantic salmon, native brook trout, and lake trout (togue) fisheries; verify tributary fly-only and live-bait rules per lake.',
    primaryAgencies: [
      { name: 'Maine Dept. of Inland Fisheries & Wildlife', url: 'https://www.maine.gov/ifw/', role: 'Depth maps, salmon rules & launches' },
      { name: 'Lake Stewards of Maine', url: 'https://www.lakestewardsofmaine.org/', role: 'Water clarity & invasive monitoring' },
    ],
    faqs: [
      {
        question: 'What is the largest lake in Maine?',
        answer: 'Moosehead Lake in Piscataquis and Somerset counties covers 75,451 acres with 280 miles of shoreline, making it Maine’s largest lake.',
      },
      {
        question: 'What is the deepest lake in Maine?',
        answer: 'Sebago Lake near Portland reaches 316 feet deep (over 300 ft), making it the deepest lake in Maine.',
      },
      {
        question: 'Do boats need a milfoil sticker in Maine?',
        answer: 'Yes. Every motorized boat operating on inland Maine waters must display a valid Lake & River Protection Sticker.',
      },
      {
        question: 'Can you drive around Mount Kineo on Moosehead Lake?',
        answer: 'No road reaches Mount Kineo peninsula directly—visitors take a passenger shuttle boat from Rockwood or paddle across the narrows.',
      },
      {
        question: 'When is ice-out on Moosehead Lake?',
        answer: 'Moosehead Lake typically hits official spring ice-out between late April and early May.',
      },
    ],
  },
  MD: {
    stateCode: 'MD',
    watershedOverview:
      'Maryland lacks large natural freshwater lakes; its public lake recreation concentrates in Garrett County’s Allegheny plateau—dominated by Deep Creek Lake (3,900 acres at 2,462 ft elevation)—plus Piedmont drinking-water reservoirs such as Liberty, Prettyboy, and Loch Raven near Baltimore.',
    boatingAndAisRules:
      'Deep Creek Lake imposes PWC restrictions on summer holiday afternoons and requires a Maryland Basic Boating Safety Certificate for anyone born on or after July 1, 1972. Baltimore-area municipal reservoirs strictly prohibit gas motors (electric-only rowing and permit fishing).',
    fishingAndAccessNotes:
      'Maryland DNR stocks walleye, smallmouth bass, northern pike, and trout in Deep Creek Lake while operating paved launching at Deep Creek Lake State Park.',
    primaryAgencies: [
      { name: 'Maryland DNR Parks & Boating', url: 'https://dnr.maryland.gov/publiclands/Pages/western/deepcreek.aspx', role: 'Deep Creek park launches & hydro rules' },
      { name: 'USGS Maryland-Delaware-DC Water Science', url: 'https://waterdata.usgs.gov/md/nwis/', role: 'Stream & reservoir gauges' },
    ],
    faqs: [
      {
        question: 'What is the largest freshwater lake in Maryland?',
        answer: 'Deep Creek Lake in Garrett County covers roughly 3,900 acres with 69 miles of shoreline, making it Maryland’s largest freshwater lake.',
      },
      {
        question: 'Are gas boats allowed on Loch Raven or Liberty Reservoir?',
        answer: 'No. Baltimore municipal drinking-water reservoirs allow electric trolling motors and rowboats by permit only; gas motors and swimming are banned.',
      },
      {
        question: 'Does Deep Creek Lake freeze for ice fishing?',
        answer: 'Yes. At 2,462 ft in the Allegheny Mountains, Deep Creek Lake freezes regularly in January and February, supporting winter walleye and yellow perch ice fishing.',
      },
      {
        question: 'Where is the public boat ramp on Deep Creek Lake?',
        answer: 'Deep Creek Lake State Park operates Maryland’s primary public launch ramp (AIS wash inspection required before backing down).',
      },
      {
        question: 'Can you waterski on Deep Creek Lake?',
        answer: 'Yes. Deep Creek allows waterskiing and wake surfing outside marked cove no-wake zones, with midday speed regulations on peak summer weekends.',
      },
    ],
  },
  MA: {
    stateCode: 'MA',
    watershedOverview:
      'Massachusetts features over 3,000 glacial kettle ponds and river impoundments led by Quabbin Reservoir (24,704 acres—supplying Boston drinking water) and Wachusett Reservoir in central Massachusetts, alongside recreation-friendly Lake Chaubunagungamaug (Webster Lake), Pontoosuc, and Onota Lake in the Berkshires.',
    boatingAndAisRules:
      'Strict drinking-water protection applies on Quabbin and Wachusett reservoirs: no swimming, wading, dogs, kayaks, or private motorized launches outside permitted low-wake DCR fishing boats at Quabbin Gate 8, 31, and 43. Statewide, Massachusetts mandates boater safety cards via phased age law.',
    fishingAndAccessNotes:
      'MassWildlife runs the Office of Fishing and Boating Access, operating paved public ramps on Webster Lake, Onota Lake, and Cape Cod ponds.',
    primaryAgencies: [
      { name: 'Massachusetts DCR (Quabbin & Wachusett)', url: 'https://www.mass.gov/locations/quabbin-reservoir', role: 'Protected water supply fishing rules' },
      { name: 'MassWildlife Fishing & Boating Access', url: 'https://www.mass.gov/orgs/office-of-fishing-and-boating-access', role: 'Public ramp directory' },
    ],
    faqs: [
      {
        question: 'What is the largest body of freshwater in Massachusetts?',
        answer: 'Quabbin Reservoir spans 24,704 acres across central Massachusetts, holding 412 billion gallons of drinking water for Greater Boston.',
      },
      {
        question: 'Can you bring your own boat or kayak onto Quabbin Reservoir?',
        answer: 'Only pre-inspected, sealed small outboard fishing boats meeting Quabbin horsepower and sanitary regulations are permitted through Gates 8, 31, and 43; kayaks, SUPs, and swimming are prohibited.',
      },
      {
        question: 'What is the longest lake name in the United States?',
        answer: 'Lake Chargoggagoggmanchauggagoggchaubunagungamaugg (commonly called Webster Lake) in Webster, Massachusetts.',
      },
      {
        question: 'Where is the deepest lake in Massachusetts?',
        answer: 'Quabbin Reservoir reaches roughly 150 feet deep near Winsor Dam; among natural lakes, Walden Pond reaches 102 feet.',
      },
      {
        question: 'When does MassWildlife stock trout in Massachusetts lakes?',
        answer: 'Stocking takes place heavily each spring (March–May) and again in autumn (September–October) across state kettle ponds.',
      },
    ],
  },
  MI: {
    stateCode: 'MI',
    watershedOverview:
      'Michigan borders four of the five Great Lakes (Superior, Michigan, Huron, and Erie—holding 21% of the world’s surface freshwater) and contains more than 11,000 inland glacial lakes including Houghton Lake (Michigan’s largest inland lake), Torch Lake, Lake St. Clair, Higgins Lake, and Burt/Mullett lakes along the Inland Waterway. Great Lakes levels cycle slowly over multi-year precipitation decades monitored by NOAA GLERL and USACE Detroit District.',
    boatingAndAisRules:
      'Michigan DNR requires all boaters born after June 30, 1996 to carry a Michigan Boater Safety Certificate. Clean, Drain, and Dry checks are strictly enforced at over 1,300 DNR public boating access sites, and Great Lakes breakwalls demand marine VHF Channel 16 readiness.',
    fishingAndAccessNotes:
      'Michigan is celebrated equally for deep Great Lakes salmon/trout trolling (Traverse City, Ludington, Marquette), Lake Erie/St. Clair walleye and smallmouth bass, and emerald inland glacial waters like Torch Lake.',
    relatedGuideSlug: 'lake-michigan-wind-forecast-by-city',
    primaryAgencies: [
      { name: 'NOAA GLERL Great Lakes Water Levels', url: 'https://www.glerl.noaa.gov/data/wlevels/', role: 'Great Lakes elevation forecasts' },
      { name: 'Michigan DNR Boating Access Sites', url: 'https://www.michigan.gov/dnr/things-to-do/boating', role: '1,300+ public ramps & state harbors' },
    ],
    faqs: [
      {
        question: 'What is the largest inland lake in Michigan?',
        answer: 'Houghton Lake in Roscommon County covers roughly 20,044 acres, making it Michigan’s largest inland lake (excluding Great Lakes and Lake St. Clair).',
      },
      {
        question: 'What is the deepest inland lake in Michigan?',
        answer: 'Torch Lake in Antrim County reaches 285 feet deep, famous for luminous Caribbean-like turquoise water clarity.',
      },
      {
        question: 'How deep is Lake Superior off Michigan’s Upper Peninsula?',
        answer: 'Lake Superior plunges to 1,332 feet north of Munising, Michigan—the deepest point among all five Great Lakes.',
      },
      {
        question: 'Are Lake Michigan and Lake Huron physically one lake?',
        answer: 'Yes. Joined by the 5-mile-wide Straits of Mackinac beneath the Mackinac Bridge, Michigan and Huron operate hydrologically as one continuous body of water at identical elevation (~577 ft IGLD85).',
      },
      {
        question: 'When does Torch Lake freeze?',
        answer: 'Because of its 285-foot depth and huge thermal volume, Torch Lake freezes relatively late (late January or February) compared to shallow Houghton Lake.',
      },
    ],
  },
  MN: {
    stateCode: 'MN',
    watershedOverview:
      'Known officially as the Land of 10,000 Lakes, Minnesota documents 11,842 lakes over 10 acres carved by retreating Wisconsin lobes into glacial moraines and Canadian Shield bedrock. Key waterways run from giant northern border waters—Lake of the Woods (Minnesota’s largest shared freshwater sea) and Rainy Lake—to Red Lake, Mille Lacs Lake, Leech Lake, Lake Winnibigoshish, and urban Lake Minnetonka.',
    boatingAndAisRules:
      'Minnesota DNR mandates pulling drain plugs and removing all aquatic plants before towing trailers on public highways. Boater safety certification updates expand operator permit requirements across adults and youth starting 2025–2028.',
    fishingAndAccessNotes:
      'Minnesota’s May walleye fishing opener and winter heated ice-house towns on Mille Lacs and Lake of the Woods are signature traditions. LakeFind contour maps track over 4,500 surveyed public launches.',
    relatedGuideSlug: 'ice-thickness-safety-chart',
    primaryAgencies: [
      { name: 'Minnesota DNR LakeFinder', url: 'https://www.dnr.state.mn.us/lakefind/index.html', role: 'Public water accesses & depth surveys' },
      { name: 'USGS Minnesota Water Science Center', url: 'https://waterdata.usgs.gov/mn/nwis/', role: 'Real-time lake & river gauges' },
    ],
    faqs: [
      {
        question: 'What is the largest lake in Minnesota?',
        answer: 'Excluding Lake Superior along the North Shore, Lake of the Woods (~950,400 total acres; ~307,000 U.S. acres) is largest, while Upper/Lower Red Lake (~288,800 acres) is largest wholly inside Minnesota and Lake Mille Lacs (132,516 acres) is second.',
      },
      {
        question: 'How many lakes are officially in Minnesota?',
        answer: 'The Minnesota DNR tallies 11,842 lakes of 10 acres or more, plus more than 4,000 miles of Boundary Waters canoe routes.',
      },
      {
        question: 'What is the minimum ice thickness for fishing in Minnesota?',
        answer: 'Minnesota DNR guidelines specify 4 inches of new, clear ice for walking, 5–7 inches for snowmobiles/ATVs, and 12–15+ inches for pickup trucks.',
      },
      {
        question: 'Do you need to pull boat drain plugs in Minnesota?',
        answer: 'Yes. State AIS law makes it illegal to transport a boat on a Minnesota road with the drain plug inserted or with weeds attached.',
      },
      {
        question: 'What is the deepest inland lake in Minnesota?',
        answer: 'Portsmouth Mine Pit Lake (350–450 ft) is deepest overall; among natural lakes, Lake Saganaga and Gabimichigami reach ~240–210 ft in the Boundary Waters.',
      },
    ],
  },
  MS: {
    stateCode: 'MS',
    watershedOverview:
      'Mississippi features large USACE Yazoo Basin flood-control impoundments across north-central hill country (Sardis Lake, Grenada Lake, Enid Lake, Arkabutla Lake), plus central Mississippi’s Ross Barnett Reservoir ("The Rez") on the Pearl River supplying Jackson’s drinking water.',
    boatingAndAisRules:
      'Anyone born after June 30, 1980 must complete an approved Boating Education Course. On shallow flooded cypress reservoirs like Ross Barnett and Grenada, boaters should respect stump-field channel markers.',
    fishingAndAccessNotes:
      'Grenada, Enid, and Sardis lakes consistently produce world-record 3-to-4-pound crappie ("sac-a-lait"), while Ross Barnett hosts regional bass tournaments.',
    primaryAgencies: [
      { name: 'USACE Vicksburg District (Yazoo Lakes)', url: 'https://www.mvk.usace.army.mil/', role: 'Sardis, Grenada & Enid flood levels' },
      { name: 'Pearl River Valley Water Supply District', url: 'https://therez.ms.gov/', role: 'Ross Barnett Reservoir levels & parks' },
    ],
    faqs: [
      {
        question: 'What is the largest lake in Mississippi?',
        answer: 'Sardis Lake covers ~98,500 acres at flood pool (~32,500 acres conservation pool), roughly matching Ross Barnett Reservoir (~33,000 acres) as Mississippi’s largest freshwater bodies.',
      },
      {
        question: 'Why are Grenada and Enid lakes famous for crappie?',
        answer: 'Seasonal USACE flood-control swings flood terrestrial shoreline vegetation every spring, fueling explosive forage growth for trophy white crappie.',
      },
      {
        question: 'Who operates Ross Barnett Reservoir?',
        answer: 'The Pearl River Valley Water Supply District manages Ross Barnett Reservoir’s water level, parks, and boat launches.',
      },
      {
        question: 'Do northern Mississippi Corps lakes drop steeply in fall?',
        answer: 'Yes. USACE drops Sardis, Enid, and Grenada 15–20 feet each autumn to provide downstream Yazoo River flood protection.',
      },
      {
        question: 'Are public ramps usable during winter drawdown in Mississippi?',
        answer: 'Primary state park and Corps ramps stay usable year-round, though extreme low-water launches in November–December may restrict deep-V cruisers.',
      },
    ],
  },
  MO: {
    stateCode: 'MO',
    watershedOverview:
      'Missouri anchors Midwest reservoir boating across the Osage and White River basins, led by Ameren’s Lake of the Ozarks (1,150 miles of serpentine shoreline) and Truman Reservoir, alongside crystal Ozark Corps lakes Table Rock, Stockton, and Pomme de Terre.',
    boatingAndAisRules:
      'Missouri State Highway Patrol Water Patrol regulates Lake of the Ozarks’ heavy summer boat traffic with strict 30 mph night speed limits, PFD laws, and wake-buffer enforcement around private docks.',
    fishingAndAccessNotes:
      'Missouri Department of Conservation manages stocked tailwaters below Table Rock and Bagnell dams alongside trophy paddlefish snagging, spotted bass, and crappie fisheries.',
    primaryAgencies: [
      { name: 'Ameren Missouri Lake Level Info', url: 'https://www.ameren.com/missouri/lake-of-the-ozarks', role: 'Lake of the Ozarks gauge & dam outflow' },
      { name: 'USACE Little Rock & Kansas City', url: 'https://www.swl.usace.army.mil/', role: 'Table Rock & Truman elevations' },
    ],
    faqs: [
      {
        question: 'What is the largest lake in Missouri?',
        answer: 'Harry S. Truman Reservoir covers roughly 55,600 acres at normal conservation pool, closely followed by Lake of the Ozarks at ~54,000 acres.',
      },
      {
        question: 'Which lake has the cleanest water in Missouri?',
        answer: 'Table Rock Lake near Branson features rocky limestone Ozark bluffs and crystal clear waters reaching 220 feet deep.',
      },
      {
        question: 'What is the night speed limit on Lake of the Ozarks?',
        answer: 'Missouri enforces a strict 30 mph speed limit across Lake of the Ozarks and Table Rock Lake between 30 minutes after sunset and 1 hour before sunrise.',
      },
      {
        question: 'Why does Lake of the Ozarks have 1,150 miles of shoreline?',
        answer: 'Bagnell Dam flooded dozens of sinuous Ozark creek valleys along the Osage River, producing hundreds of winding coves.',
      },
      {
        question: 'Do Missouri lakes freeze in winter?',
        answer: 'Deep main channels of Table Rock and Lake of the Ozarks rarely freeze completely, though shallow northern coves experience thin winter ice.',
      },
    ],
  },
  MT: {
    stateCode: 'MT',
    watershedOverview:
      'Montana watersheds straddle the Continental Divide: glacial basins flowing west to the Columbia (Flathead Lake—the largest natural freshwater lake west of the Mississippi in the lower 48, plus Lake McDonald and Whitefish Lake) and vast Missouri River plains reservoirs flowing east (Fort Peck Lake at 245,000 acres and Canyon Ferry).',
    boatingAndAisRules:
      'Montana Fish, Wildlife & Parks maintains mandatory highway watercraft inspection stations statewide to keep zebra and quagga mussels out of Columbia River headwaters.',
    fishingAndAccessNotes:
      'Deep glacial Flathead Lake harbors Mackinaw (lake trout) and whitefish, while Fort Peck ranks among America’s elite walleye, northern pike, and paddlefish reservoirs.',
    primaryAgencies: [
      { name: 'Montana Fish, Wildlife & Parks (FWP)', url: 'https://fwp.mt.gov/', role: 'AIS check stations & state park launches' },
      { name: 'USACE Omaha District (Fort Peck)', url: 'https://www.nwo.usace.army.mil/', role: 'Fort Peck reservoir gauges' },
    ],
    faqs: [
      {
        question: 'What is the largest natural lake in Montana?',
        answer: 'Flathead Lake covers 122,880 acres (191 sq mi) between Kalispell and Polson, making it the largest natural freshwater lake west of the Mississippi in the contiguous U.S.',
      },
      {
        question: 'What is the largest man-made lake in Montana?',
        answer: 'Fort Peck Lake on the Missouri River spans roughly 245,000 acres with over 1,520 miles of shoreline.',
      },
      {
        question: 'Are aquatic invasive inspections mandatory in Montana?',
        answer: 'Yes. Anyone hauling a boat, kayak, or paddleboard into or across Montana must stop at every open FWP watercraft inspection station.',
      },
      {
        question: 'Can you boat to Wild Horse Island on Flathead Lake?',
        answer: 'Yes. Wild Horse Island State Park is day-use only and accessible exclusively by boat, kayak, or charter from Flathead Lake.',
      },
      {
        question: 'When does snowmelt refill Canyon Ferry and Flathead Lake?',
        answer: 'Mountain snowpack runoff drives peak inflows across Montana lakes between late May and early July.',
      },
    ],
  },
  NE: {
    stateCode: 'NE',
    watershedOverview:
      'Nebraska lakes center along the North Platte and Republican river irrigation corridors—led by Lake McConaughy ("Big Mac," 35,700 acres of white Sandhills quartz beaches behind Kingsley Dam), Lewis & Clark Lake on the Missouri River border, and Harlan County Reservoir.',
    boatingAndAisRules:
      'Strong High Plains wind gusts build fast chop on exposed open basins like Lake McConaughy; boaters must check NWS wind alerts before launching beyond Martin Bay or Cedar View.',
    fishingAndAccessNotes:
      'CNPPID and Nebraska Game and Parks monitor walleye, wiper, and white bass runs along Kingsley Dam and Ogallala beaches.',
    primaryAgencies: [
      { name: 'Central Nebraska Public Power & Irrigation (CNPPID)', url: 'https://cnppid.com/lake-mcconaughy-water-data/', role: 'Daily Lake McConaughy elevation' },
      { name: 'Nebraska Game and Parks', url: 'https://outdoornebraska.gov/', role: 'State Recreation Area beaches & ramps' },
    ],
    faqs: [
      {
        question: 'What is the largest lake in Nebraska?',
        answer: 'Lake McConaughy near Ogallala spans up to 35,700 surface acres when at full pool (3,265 ft MSL).',
      },
      {
        question: 'Why does Lake McConaughy have white sand beaches?',
        answer: 'Fine quartz sands from the adjacent Nebraska Sandhills line its northern and western shores, creating wide natural sandy beaches.',
      },
      {
        question: 'Where do boaters launch on Lake McConaughy?',
        answer: 'Concrete public ramps operate at Martin Bay, Cedar View, Arthur Bay, Otter Creek, and Spillway Bay depending on reservoir elevation.',
      },
      {
        question: 'Does Lewis & Clark Lake share a border with South Dakota?',
        answer: 'Yes. Impounded by Gavins Point Dam on the Missouri River, Lewis & Clark Lake serves boaters from both Nebraska and South Dakota.',
      },
      {
        question: 'What fish species is Lake McConaughy most famous for?',
        answer: 'Lake McConaughy is a nationally acclaimed destination for walleye, hybrid striped bass (wipers), white bass, and rainbow trout.',
      },
    ],
  },
  NV: {
    stateCode: 'NV',
    watershedOverview:
      'Nevada spans the Great Basin’s ancient pluvial remnants (Lake Tahoe’s eastern Nevada shore, Pyramid Lake’s desert tufa basin, Walker Lake) and towering Lower Colorado River canyon reservoirs (Lake Mead and Lake Mohave). Multi-year basin hydrology governs Mead, while snowpack along the eastern Sierra feeds Pyramid Lake via the Truckee River.',
    boatingAndAisRules:
      'Both Lake Tahoe (TRPA mandatory seal program) and Lake Mead (NPS quagga decontamination) maintain strict inspection rules. Sudden Great Basin afternoon winds can trigger hazardous whitecaps on Pyramid Lake and Mead’s Boulder Basin.',
    fishingAndAccessNotes:
      'Pyramid Lake requires special tribal permits from the Pyramid Lake Paiute Tribe for trophy Lahontan cutthroat trout, while Mead and Mohave offer reciprocal NV/AZ striped bass fishing.',
    relatedGuideSlug: 'lake-mead-water-level-today',
    primaryAgencies: [
      { name: 'U.S. Bureau of Reclamation (Lake Mead)', url: 'https://www.usbr.gov/lc/region/g4000/hourly/', role: 'Lake Mead & Mohave hourly elevation' },
      { name: 'Nevada Dept. of Wildlife (NDOW)', url: 'https://www.ndow.org/waters/', role: 'State reservoirs & ramp conditions' },
    ],
    faqs: [
      {
        question: 'What is the full pool vs dead pool on Lake Mead?',
        answer: 'Spillway crest is 1,229.0 ft MSL (normal conservation pool 1,221.4 ft MSL), minimum power pool is 950.0 ft MSL, and dead pool is 895.0 ft MSL.',
      },
      {
        question: 'Is a separate permit needed to boat or fish Pyramid Lake?',
        answer: 'Yes. Pyramid Lake sits wholly within the Pyramid Lake Paiute Reservation and requires a tribal recreation/fishing permit.',
      },
      {
        question: 'What is the clearest lake in Nevada?',
        answer: 'Lake Tahoe on the Nevada–California state line maintains Secchi clarity of 60–75+ feet along Sand Harbor and Cave Rock.',
      },
      {
        question: 'Which Nevada reservoirs freeze in winter?',
        answer: 'High-desert northeastern lakes like Wild Horse Reservoir freeze reliably for winter ice fishing, whereas Mead, Mohave, and Tahoe remain ice-free.',
      },
      {
        question: 'Do boat ramps stay open at Lake Mead below 1,050 ft?',
        answer: 'Yes—Hemenway Harbor, Callville Bay, and South Cove feature articulated concrete low-water ramp extensions.',
      },
    ],
  },
  NH: {
    stateCode: 'NH',
    watershedOverview:
      'New Hampshire’s Lakes Region concentrates glacial clear-water basins at the southern edge of the White Mountains, anchored by 44,586-acre Lake Winnipesaukee (264 islands), Squam Lake, Lake Sunapee, and Winnisquam. NHDES Dam Bureau regulates seasonal lake-level drawdowns roughly 2–3 feet each October for shoreline ice protection.',
    boatingAndAisRules:
      'New Hampshire requires a mandatory Boating Education Certificate for every person aged 16+ operating a vessel over 25 horsepower, plus a strict 150-foot headway-speed Safe Passage rule around all shores, islands, and moored craft.',
    fishingAndAccessNotes:
      'Clean granitic basins harbor cold-water landlocked Atlantic salmon, lake trout, and trophy smallmouth bass with NH Fish & Game public ramps and winter bobhouses.',
    primaryAgencies: [
      { name: 'NH Dept. of Environmental Services (Lake Levels)', url: 'https://www.des.nh.gov/water/rivers-and-lakes/lake-levels', role: 'Dam Bureau seasonal pool gauges' },
      { name: 'NH Fish & Game Public Access', url: 'https://www.wildlife.nh.gov/fishing-new-hampshire', role: 'Boat ramps & salmon rules' },
    ],
    faqs: [
      {
        question: 'What is the largest lake in New Hampshire?',
        answer: 'Lake Winnipesaukee spans 44,586 acres with 264 habitable or named islands and 288 miles of shoreline.',
      },
      {
        question: 'What is New Hampshire’s 150-foot Safe Passage law?',
        answer: 'Boats must slow to headway (no-wake) speed whenever passing within 150 feet of another vessel, swimmer, dock, island, or shoreline.',
      },
      {
        question: 'Does New Hampshire require a boating license?',
        answer: 'Yes. Operators driving boats powered by more than 25 horsepower must hold a valid Boating Education Certificate.',
      },
      {
        question: 'What is the clearest lake in New Hampshire?',
        answer: 'Newfound Lake and Squam Lake consistently rank among New England’s clearest glacial lakes.',
      },
      {
        question: 'When is annual drawdown on Lake Winnipesaukee?',
        answer: 'The Weirs Channel dam begins autumn drawdown right after Columbus Day in October to prevent winter ice jacking on docks.',
      },
    ],
  },
  NJ: {
    stateCode: 'NJ',
    watershedOverview:
      'New Jersey’s freshwater lakes split between northern Highland glacial basins enlarged for 19th-century canals and drinking water (Lake Hopatcong, Greenwood Lake, Spruce Run Reservoir, Round Valley Reservoir) and calm tannin-rich Pinelands cranberry/cedar lakes in southern Jersey.',
    boatingAndAisRules:
      'Operators of motorized vessels require BOTH a New Jersey Boat Safety Certificate and (on non-tidal inland waters like Hopatcong and Spruce Run) a New Jersey Driver License boat endorsement.',
    fishingAndAccessNotes:
      'Round Valley Reservoir (180 ft deep) and Lake Hopatcong lead state trophy lake trout, muskie, and hybrid striped bass catches, while electric-only rules govern many county reservoirs.',
    primaryAgencies: [
      { name: 'NJ DEP Division of Fish & Wildlife', url: 'https://dep.nj.gov/njfw/fishing/freshwater/', role: 'Trout stocking & ramp access' },
      { name: 'New Jersey Water Supply Authority', url: 'https://www.njwsa.org/', role: 'Spruce Run & Round Valley levels' },
    ],
    faqs: [
      {
        question: 'What is the largest freshwater lake in New Jersey?',
        answer: 'Lake Hopatcong spans ~2,500 acres across Morris and Sussex counties, ranking as New Jersey’s largest freshwater lake.',
      },
      {
        question: 'What is the deepest lake in New Jersey?',
        answer: 'Round Valley Reservoir in Hunterdon County reaches 180 feet deep—more than triple the depth of natural glacial lakes in the state.',
      },
      {
        question: 'What boat license is required on Lake Hopatcong?',
        answer: 'Both a NJ Boating Safety Certificate and a Motor Vehicle Commission Boat Endorsement on your driver license are required on non-tidal waters.',
      },
      {
        question: 'Where can sailboats sail in New Jersey?',
        answer: 'Spruce Run Reservoir and Lake Hopatcong host active dinghy and daysailer sailing fleets.',
      },
      {
        question: 'Are gas outboard motors allowed on Round Valley Reservoir?',
        answer: 'Round Valley limits boat outboards to 10 horsepower maximum to protect clear deep-water reservoir quality.',
      },
    ],
  },
  NM: {
    stateCode: 'NM',
    watershedOverview:
      'New Mexico lake storage relies on Rio Grande, Pecos, and Canadian river federal reservoirs—led by Elephant Butte Reservoir, Navajo Lake (shared with Colorado), Conchas Lake, and Ute Lake. Spring Rocky Mountain runoff into Navajo and Heron lakes contrasts with summer monsoon pulses in southern New Mexico.',
    boatingAndAisRules:
      'High-desert winds regularly build afternoon choppy swells on Elephant Butte and Conchas; New Mexico State Parks requires vessel registration and AIS Clean/Drain/Dry protocols.',
    fishingAndAccessNotes:
      'Walleye, striped bass, white bass, and smallmouth bass sustain state-park launch access across Elephant Butte, Conchas, and Navajo Lake.',
    primaryAgencies: [
      { name: 'New Mexico State Parks Boating', url: 'https://www.emnrd.nm.gov/spd/', role: 'Ramp openings & lake park rules' },
      { name: 'USBR Upper Colorado & Albuquerque', url: 'https://www.usbr.gov/uc/albuq/', role: 'Elephant Butte, Heron & Navajo storage' },
    ],
    faqs: [
      {
        question: 'What is the largest lake in New Mexico?',
        answer: 'Elephant Butte Reservoir along the Rio Grande spans up to 36,500 acres when full, making it New Mexico’s largest lake.',
      },
      {
        question: 'What is the deepest lake in New Mexico?',
        answer: 'Navajo Lake in northwestern New Mexico reaches nearly 380–400 feet deep behind Navajo Dam.',
      },
      {
        question: 'Do low water levels close boat ramps at Elephant Butte?',
        answer: 'Extended dry Rio Grande winters can restrict upper ramps; check New Mexico State Parks Dam Site and Rock Canyon status before launching large cruisers.',
      },
      {
        question: 'Can you camp on the beach at Elephant Butte?',
        answer: 'Yes. Designated primitive shoreline beach camping is permitted along approved sandy coves inside Elephant Butte Lake State Park.',
      },
      {
        question: 'Where can you fish for cold-water salmon in New Mexico?',
        answer: 'Heron Lake and Navajo Lake support thriving kokanee salmon and lake trout fisheries in northern New Mexico.',
      },
    ],
  },
  NY: {
    stateCode: 'NY',
    watershedOverview:
      'New York’s 7,600+ freshwater lakes include two Laurentian Great Lakes shorelines (Lake Ontario & Lake Erie), the eleven deep glacially carved Finger Lakes (Seneca, Cayuga, Keuka, Skaneateles), Adirondack wilderness giants (Lake George, Great Sacandaga), Lake Champlain along the Vermont border, and central New York’s Oneida Lake.',
    boatingAndAisRules:
      'Under New York’s Brianna’s Law, starting January 1, 2025 EVERY motorized boat operator regardless of age must hold a New York State Boater Safety Certificate. Adirondack Park and Finger Lakes ramps enforce strict boat steward AIS inspections.',
    fishingAndAccessNotes:
      'Lake Ontario tributary salmonid trolling, Oneida Lake walleye, and Seneca/Cayuga lake trout lead DEC sportfishing opportunities with hundreds of public hard-surface launches.',
    relatedGuideSlug: 'best-sailing-lakes-us',
    primaryAgencies: [
      { name: 'NYS Parks Marine Services & Boating', url: 'https://parks.ny.gov/boating/', role: 'Brianna’s Law certification & launches' },
      { name: 'NYS DEC Places to Fish & Boat', url: 'https://dec.ny.gov/things-to-do/freshwater-fishing', role: 'Lake contours & AIS boat stewards' },
    ],
    faqs: [
      {
        question: 'What is the deepest Finger Lake in New York?',
        answer: 'Seneca Lake reaches 618 feet deep—making it both the deepest Finger Lake and the deepest glacial lake wholly inside New York State.',
      },
      {
        question: 'What is the largest lake entirely inside New York?',
        answer: 'Oneida Lake northeast of Syracuse spans roughly 50,894 acres, ranking as the largest lake wholly within New York boundaries.',
      },
      {
        question: 'Does New York require a boater safety card for all adults?',
        answer: 'Yes. Brianna’s Law phased in completely on January 1, 2025, requiring all operators of motorized vessels in New York to carry a boating safety certificate.',
      },
      {
        question: 'Where are the main Great Lakes harbors on Lake Ontario in NY?',
        answer: 'Key ports include Rochester (Charlotte/Irondequoit), Sodus Bay, Oswego, Henderson Harbor, and Youngstown at the Niagara River mouth.',
      },
      {
        question: 'Can you camp on Lake George islands?',
        answer: 'Yes. NYS DEC operates 387 boat-access island campsites across 44 state-owned islands on Lake George.',
      },
    ],
  },
  NC: {
    stateCode: 'NC',
    watershedOverview:
      'North Carolina hosts two major freshwater regions: heavily populated Piedmont hydroelectric reservoirs built along the Catawba and Yadkin-Pee Dee chains by Duke Energy (Lake Norman, Lake Wylie, High Rock, Badin), plus steep Appalachian mountain reservoirs in western North Carolina (Fontana Lake, Lake James, Chatuge, Nantahala).',
    boatingAndAisRules:
      'Anyone born on or after January 1, 1988 must complete a NASBLA-approved Boater Safety Education course. Piedmont summer congestion makes channel marker literacy and Clean/Drain/Dry hydrilla prevention essential.',
    fishingAndAccessNotes:
      'NC Wildlife Resources Commission operates over 250 free paved Boating Access Areas nationwide-grade quality, supporting striped bass, spotted bass, walleye, and smallmouth.',
    primaryAgencies: [
      { name: 'Duke Energy Lake Levels & Flows', url: 'https://www.duke-energy.com/community/lakes/levels', role: 'Norman, Wylie, James & Keowee data' },
      { name: 'NC Wildlife Resources Commission', url: 'https://www.ncwildlife.org/Boating/Where-to-Boat', role: 'Free state boat ramp directory' },
    ],
    faqs: [
      {
        question: 'What is the largest lake wholly inside North Carolina?',
        answer: 'Lake Norman north of Charlotte covers 32,510 acres with 520 miles of shoreline, while Kerr Lake (50,000 acres) straddles the Virginia border.',
      },
      {
        question: 'Who controls water levels on Lake Norman?',
        answer: 'Duke Energy manages Lake Norman at Cowans Ford Dam for hydroelectric peaking, cooling water, and public recreation.',
      },
      {
        question: 'Are NC Wildlife boat ramps free to launch?',
        answer: 'Yes. Boating Access Areas maintained by the North Carolina Wildlife Resources Commission do not charge ramp launch fees.',
      },
      {
        question: 'Which mountain lake in North Carolina is deepest?',
        answer: 'Fontana Lake beside Great Smoky Mountains National Park reaches 440+ feet deep behind Fontana Dam.',
      },
      {
        question: 'Does Fontana Lake undergo heavy winter drawdown?',
        answer: 'Yes. TVA drops Fontana Lake up to 40–50 feet every winter for Tennessee Valley flood control, exposing historic drowned roadbeds.',
      },
    ],
  },
  ND: {
    stateCode: 'ND',
    watershedOverview:
      'North Dakota anchors the upper Missouri River Pick-Sloan system with Lake Sakakawea (382,000 acres behind Garrison Dam—third-largest U.S. reservoir) alongside the surging closed-basin natural glacial lake of Devils Lake in northeastern North Dakota.',
    boatingAndAisRules:
      'Strong prairie cold fronts generate steep breaking waves quickly across exposed 178-mile Sakakawea; North Dakota Game and Fish enforces strict drain-plug removal to prevent zebra mussels.',
    fishingAndAccessNotes:
      'North Dakota ranks among the premier walleye, northern pike, and winter ice-fishing states in the country, plus rare inland Chinook salmon trolling in Sakakawea.',
    relatedGuideSlug: 'ice-thickness-safety-chart',
    primaryAgencies: [
      { name: 'USACE Omaha District (Garrison Dam)', url: 'https://www.nwo.usace.army.mil/Missions/Dam-and-Lake-Projects/Missouri-River-Dams/Garrison/', role: 'Lake Sakakawea elevation & releases' },
      { name: 'North Dakota Game and Fish', url: 'https://gf.nd.gov/fishing/boating-access', role: 'Ramp open/closed status' },
    ],
    faqs: [
      {
        question: 'What is the largest lake in North Dakota?',
        answer: 'Lake Sakakawea on the Missouri River spans roughly 382,000 acres with 1,340 miles of shoreline; Devils Lake is North Dakota’s largest natural lake.',
      },
      {
        question: 'Why has Devils Lake expanded so dramatically?',
        answer: 'Devils Lake sits in a closed endorheic drainage basin—wet climate cycles since the 1990s tripled its surface area before engineered state flood outlets stabilized levels.',
      },
      {
        question: 'Are there salmon in Lake Sakakawea?',
        answer: 'Yes. Cold deep oxygenated water near Garrison Dam supports landlocked Chinook salmon stocked by ND Game and Fish.',
      },
      {
        question: 'When is Lake Sakakawea frozen for ice fishing?',
        answer: 'Most Sakakawea bays and main basins freeze solid from December through late March (verify safe clear ice near current channels).',
      },
      {
        question: 'Where do boats launch on Devils Lake?',
        answer: 'Major concrete ramps operate at Grahams Island State Park, Six Mile Bay, Woodland Resort, and Spirit Lake Casino marina.',
      },
    ],
  },
  OH: {
    stateCode: 'OH',
    watershedOverview:
      'Ohio lake life revolves around Lake Erie’s Western and Central basins (Toledo, Sandusky Bay, Put-in-Bay, Cleveland—the shallowest, warmest Great Lake and Walleye Capital of the World) plus inland state-park and Muskingum Watershed Conservancy District lakes including Grand Lake St. Marys, Alum Creek, Salt Fork, and Buckeye Lake.',
    boatingAndAisRules:
      'Ohio DNR requires every motorized boat operator born on or after January 1, 1982 operating >10 HP craft to hold a Boater Education Certificate. On Lake Erie, wind-driven seiches frequently raise or drop Toledo harbor levels by 3+ feet in hours.',
    fishingAndAccessNotes:
      'Spring walleye reefs near Camp Perry, summer Put-in-Bay perch limits, and inland muskie reservoirs (Piedmont, Clear Fork, Alum Creek) headline ODNR programs.',
    relatedGuideSlug: 'lake-erie-boating-conditions',
    primaryAgencies: [
      { name: 'Ohio DNR Lake Erie & Inland Lakes', url: 'https://ohiodnr.gov/discover-and-learn/land-water/lake-erie', role: 'Lake Erie buoys & ODNR ramps' },
      { name: 'NOAA GLERL Lake Erie Operational Forecast', url: 'https://www.glerl.noaa.gov/', role: 'Seiche & wave forecasts' },
    ],
    faqs: [
      {
        question: 'What is the largest inland lake entirely inside Ohio?',
        answer: 'Grand Lake St. Marys covers ~13,500 acres (built in the 1840s as a Miami-Erie Canal feeder), ahead of Mosquito Creek Lake and Salt Fork.',
      },
      {
        question: 'Why does Lake Erie get rougher faster than Lake Michigan?',
        answer: 'Lake Erie’s Western Basin averages under 25–30 feet deep, causing wind energy to pile into steep, tightly spaced short-period waves.',
      },
      {
        question: 'What causes sudden water drops in Toledo Harbor?',
        answer: 'Strong southwest winds push Lake Erie’s water eastward toward Buffalo in a "seiche," dropping Toledo and Maumee Bay levels by 3 to 7 feet until winds calm.',
      },
      {
        question: 'What is the deepest lake in Ohio?',
        answer: 'Seneca Lake in Guernsey/Noble counties and deep quarry lakes reach ~50–65 ft inland, while Lake Erie’s eastern basin outside Ohio reaches 210 ft.',
      },
      {
        question: 'Where can boaters dock at Put-in-Bay?',
        answer: 'Transient public dockage is available at Put-in-Bay Village Docks (DeRivera Park), The Keys, and South Bass Island State Park launch.',
      },
    ],
  },
  OK: {
    stateCode: 'OK',
    watershedOverview:
      'Oklahoma boasts more than 200 man-made reservoirs—exceeding one million surface acres—constructed by the U.S. Army Corps of Engineers Tulsa District, Grand River Dam Authority (GRDA), and Bureau of Reclamation along the Arkansas, Red, Canadian, and Grand river valleys. Lake Eufaula (102,200 acres), Lake Texoma (89,000 acres), Grand Lake O’ the Cherokees, Broken Bow, and Tenkiller supply flood defense, hydropower, and warmwater recreation.',
    boatingAndAisRules:
      'Operators aged 12–15 must complete Oklahoma Boat Safety Education. Plains thunderstorm gusts and submerged red-clay flats require reliable depth sonar across upper river arms.',
    fishingAndAccessNotes:
      'Texoma leads inland natural-reproducing striped bass fisheries, Eufaula and Grand Lake host Bassmaster events, and Broken Bow offers trout tailwaters and crystal Ouachita pine waters.',
    relatedGuideSlug: 'oklahoma-lake-levels',
    primaryAgencies: [
      { name: 'USACE Tulsa District Water Control', url: 'https://www.swt-wc.usace.army.mil/', role: 'Hourly Oklahoma reservoir levels' },
      { name: 'Grand River Dam Authority (GRDA)', url: 'https://www.grda.com/lake-levels/', role: 'Grand Lake & Hudson telemetry' },
      { name: 'Oklahoma Dept. of Wildlife Conservation', url: 'https://www.wildlifedepartment.com/', role: 'Fishing forecasts & ramps' },
    ],
    faqs: [
      {
        question: 'What is the largest lake entirely within Oklahoma?',
        answer: 'Lake Eufaula spans ~102,200 acres and 800 miles of shoreline wholly inside Oklahoma; Lake Texoma covers 89,000 acres along the Texas border.',
      },
      {
        question: 'What is the clearest lake in Oklahoma?',
        answer: 'Broken Bow Lake in southeastern Oklahoma’s Kiamichi Mountains and Lake Tenkiller in the Ozark foothills maintain exceptional water clarity.',
      },
      {
        question: 'Where do official Oklahoma lake levels come from?',
        answer: 'USACE Tulsa District publishes hourly gauge stages for Eufaula, Texoma, Keystone, Tenkiller, and Fort Gibson, while GRDA reports Grand Lake.',
      },
      {
        question: 'Is a special permit needed for Lake Texoma striped bass?',
        answer: 'The Lake Texoma Special Fishing License allows anglers to fish the entire boundary lake from either Oklahoma or Texas without purchasing both state non-resident licenses.',
      },
      {
        question: 'Why does Oklahoma have so many reservoirs and almost no natural lakes?',
        answer: 'Semi-arid plains lacked Ice Age glaciation; 20th-century dam engineering created massive impoundments where flat rivers once meandered.',
      },
    ],
  },
  OR: {
    stateCode: 'OR',
    watershedOverview:
      'Oregon’s lakes span ancient volcanic Cascade calderas—led by Crater Lake (America’s deepest lake at 1,949 ft, lacking any inlet or outlet river)—plus high-desert fault lakes (Upper Klamath Lake, Odell, Waldo) and Columbia/Willamette flood-control impoundments (Detroit Lake, Fern Ridge, Lake Billy Chinook).',
    boatingAndAisRules:
      'Oregon State Marine Board requires a Boater Education Card for all motorboat operators >10 HP and a Waterway Access Permit for non-motorized kayaks/SUPs 10 ft or longer, plus mandatory roadside AIS inspection stops.',
    fishingAndAccessNotes:
      'Private boats are banned on Crater Lake to protect biological purity; Odell, Waldo, and Billy Chinook deliver deep kokanee salmon, bull trout, and Mackinaw fisheries.',
    primaryAgencies: [
      { name: 'Oregon State Marine Board', url: 'https://www.oregon.gov/osmb/', role: 'Boat ramps & Waterway Access Permits' },
      { name: 'USACE Portland District (Willamette Dams)', url: 'https://www.nwp.usace.army.mil/', role: 'Detroit, Foster & Fern Ridge pools' },
    ],
    faqs: [
      {
        question: 'Can you launch a kayak or paddleboard on Crater Lake?',
        answer: 'No. Private boats, kayaks, and paddleboards are strictly forbidden on Crater Lake to prevent introducing invasive pathogens and mussels.',
      },
      {
        question: 'What is the largest lake in Oregon by surface area?',
        answer: 'Upper Klamath Lake spans ~61,500–90,000 acres depending on seasonal storage, making it Oregon’s largest freshwater body by surface area.',
      },
      {
        question: 'Why does Detroit Lake drop so low in winter?',
        answer: 'USACE Portland District draws Detroit Lake down 120+ vertical feet each fall to absorb winter Cascade rainstorms and safeguard the Willamette Valley.',
      },
      {
        question: 'Do kayakers need a permit in Oregon?',
        answer: 'Yes. Oregon requires a Waterway Access Permit for human-powered craft (kayaks, canoes, SUPs) 10 feet or longer.',
      },
      {
        question: 'What is Oregon’s clearest alpine lake besides Crater Lake?',
        answer: 'Waldo Lake in the Willamette National Forest prohibits gas engines, maintaining ultra-oligotrophic clarity rivaling Crater Lake.',
      },
    ],
  },
  PA: {
    stateCode: 'PA',
    watershedOverview:
      'Pennsylvania features Presque Isle Bay on Lake Erie, natural glacial Pocono lakes (Lake Wallenpaupack—hydro impoundment over glacial valleys), and deep Appalachian Corps/state reservoirs including Raystown Lake (8,300 acres of undeveloped shoreline), Pymatuning Reservoir, and Kinzua (Allegheny Reservoir).',
    boatingAndAisRules:
      'Pennsylvania Fish and Boat Commission requires a Boating Safety Education Certificate for PWC operators and motorboat operators born on or after January 1, 1982, plus launch permits on DCNR State Park ramps.',
    fishingAndAccessNotes:
      'Raystown Lake draws striped bass and lake trout trollers plus world-class Allegrippis mountain biking, while Lake Erie tributaries host phenomenal fall steelhead.',
    primaryAgencies: [
      { name: 'Pennsylvania Fish & Boat Commission', url: 'https://www.fishandboat.com/', role: 'Public ramps & trout stocking' },
      { name: 'USACE Baltimore & Pittsburgh Districts', url: 'https://www.nab.usace.army.mil/', role: 'Raystown & Kinzua elevations' },
    ],
    faqs: [
      {
        question: 'What is the largest lake wholly inside Pennsylvania?',
        answer: 'Raystown Lake in Huntingdon County spans 8,300 acres wholly inside PA, while Pymatuning Reservoir (17,088 acres) is largest overall along the Ohio border.',
      },
      {
        question: 'Does Raystown Lake allow unlimited boat horsepower?',
        answer: 'Yes—Raystown imposes no horsepower ceiling, unlike many PA State Park lakes capped at 10–20 HP or electric-only.',
      },
      {
        question: 'Are private docks permitted on Raystown Lake?',
        answer: 'No. The Army Corps maintains an unbroken public buffer around all 118 miles of Raystown shoreline with no private houses or docks.',
      },
      {
        question: 'What is the largest natural lake inside Pennsylvania?',
        answer: 'Conneaut Lake in Crawford County (925 acres) is Pennsylvania’s largest natural glacial lake.',
      },
      {
        question: 'Do kayaks need a launch permit in Pennsylvania state parks?',
        answer: 'Yes. Unpowered boats launching at PFBC or PA State Park ramps require either PFBC boat registration or a DCNR/PFBC Launch Permit.',
      },
    ],
  },
  RI: {
    stateCode: 'RI',
    watershedOverview:
      'Rhode Island’s inland freshwater consists of pristine protected municipal drinking-water supplies—Scituate Reservoir (3,390 acres serving 60% of the state)—alongside popular South County glacial recreation ponds such as Worden Pond, Watchaug Pond, and Johnson’s Pond.',
    boatingAndAisRules:
      'No public boating, swimming, or fishing is allowed on Scituate Reservoir. Public freshwater paddling and angling center on RIDEM-accessible South County ponds (operators born after Jan 1, 1986 need Boater Safety cards).',
    fishingAndAccessNotes:
      'RIDEM Division of Fish & Wildlife stocks rainbow/brook trout in over 40 ponds and maintains paved kayak/boat ramps at Worden Pond and Beach Pond.',
    primaryAgencies: [
      { name: 'Rhode Island DEM Fish & Wildlife', url: 'https://dem.ri.gov/natural-resources-bureau/fish-wildlife', role: 'Freshwater boat ramps & stocking' },
      { name: 'Providence Water Supply Board', url: 'https://www.provwater.com/', role: 'Scituate Reservoir watershed rules' },
    ],
    faqs: [
      {
        question: 'What is the largest freshwater body in Rhode Island?',
        answer: 'Scituate Reservoir covers ~3,390 acres in Providence County; Worden Pond (1,075 acres) is Rhode Island’s largest natural freshwater pond.',
      },
      {
        question: 'Can you boat or fish in Scituate Reservoir?',
        answer: 'No. Scituate Reservoir is strictly closed to recreational boating, swimming, and public fishing to safeguard metropolitan Providence drinking water.',
      },
      {
        question: 'Where is the best public freshwater boating lake in RI?',
        answer: 'Worden Pond, Watchaug Pond (Burlingame State Park), and Beach Pond along the CT border offer open public RIDEM boat ramps.',
      },
      {
        question: 'Do you need a freshwater fishing license in Rhode Island?',
        answer: 'Yes—anglers aged 15+ require a RI Freshwater Fishing License (plus a Trout Conservation Stamp to keep trout).',
      },
      {
        question: 'Does Johnson’s Pond have public ramp access?',
        answer: 'Public access on Flat River Reservoir (Johnson’s Pond) has historically been limited; verify current RIDEM access status prior to trailering.',
      },
    ],
  },
  SC: {
    stateCode: 'SC',
    watershedOverview:
      'South Carolina features sprawling Santee-Cooper lakes (Lake Marion and Lake Moultrie—linked by a 6.5-mile diversion canal feeding the Cooper River), Midlands Lake Murray near Columbia, and massive Savannah River USACE lakes (Hartwell, Thurmond/Clarks Hill, Richard B. Russell) along the Georgia boundary.',
    boatingAndAisRules:
      'Standing drowned cypress and timber stumps across Lake Marion and Lake Moultrie demand strict attention to USCG navigation markers; SC DNR enforces boater education for operators under 16.',
    fishingAndAccessNotes:
      'Lake Hartwell hosts Bassmaster Classics, Lake Murray shines for summertime schooling striped bass, and Santee-Cooper holds multiple giant blue catfish world records.',
    primaryAgencies: [
      { name: 'Santee Cooper Lakes Levels', url: 'https://www.santeecooper.com/', role: 'Marion & Moultrie gauges & schedules' },
      { name: 'SC Dept. of Natural Resources', url: 'https://www.dnr.sc.gov/boating.html', role: 'Public boat ramp directory' },
    ],
    faqs: [
      {
        question: 'What is the largest lake in South Carolina?',
        answer: 'Lake Marion covers ~110,600 acres across five central SC counties, ranking as South Carolina’s largest lake.',
      },
      {
        question: 'What is Lake Murray famous for?',
        answer: 'Lake Murray (50,000 acres near Columbia) is celebrated for purple martin roosts on Bomb Island and productive striped bass & largemouth fishing.',
      },
      {
        question: 'Are Lake Marion and Lake Moultrie connected?',
        answer: 'Yes—a 6.5-mile navigable Diversion Canal links Lake Marion and Lake Moultrie, allowing boaters to traverse between Pinopolis Lock and Santee.',
      },
      {
        question: 'What is the deepest lake in South Carolina?',
        answer: 'Lake Jocassee in the Blue Ridge foothills reaches ~350–380 feet deep with crystal-clear cold mountain tributaries.',
      },
      {
        question: 'Does Lake Hartwell share water with Georgia?',
        answer: 'Yes. Managed by USACE Savannah District, Lake Hartwell borders both Anderson/Pickens counties (SC) and Hart/Franklin counties (GA).',
      },
    ],
  },
  SD: {
    stateCode: 'SD',
    watershedOverview:
      'South Dakota bisects along the Missouri River chain of giant federal reservoirs—Lake Oahe (231 miles long behind Oahe Dam), Lake Sharpe, Lake Francis Case, and Lewis & Clark Lake—contrasted in eastern South Dakota by prolific Glacial Lakes prairie potholes around Waubay and Roy Lake.',
    boatingAndAisRules:
      'South Dakota Game, Fish & Parks enforces strict Clean, Drain, and Dry rules and boat plug removal on highways to shield Missouri River dams from invasive zebra mussels.',
    fishingAndAccessNotes:
      'Oahe and Francis Case lead Midwest walleye and Chinook salmon harvests, while northeastern Glacial Lakes attract winter ice anglers and spring perch fishing.',
    primaryAgencies: [
      { name: 'South Dakota Game, Fish & Parks', url: 'https://gfp.sd.gov/boating/', role: 'Public ramps, AIS rules & fishing reports' },
      { name: 'USACE Omaha District (Missouri Mainstem)', url: 'https://www.nwo.usace.army.mil/', role: 'Oahe, Sharpe & Francis Case levels' },
    ],
    faqs: [
      {
        question: 'What is the largest lake in South Dakota?',
        answer: 'Lake Oahe covers ~370,000 acres stretching 231 miles upstream from Pierre into North Dakota.',
      },
      {
        question: 'Where are South Dakota’s natural glacial lakes located?',
        answer: 'Northeastern South Dakota’s Prairie Coteau (around Webster and Sisseton) holds dozens of natural glacial lakes like Waubay, Enemy Swim, and Pickerel lakes.',
      },
      {
        question: 'Can you boat from Pierre through Lake Oahe?',
        answer: 'Yes—ramps at Oahe Downstream, Spring Creek, and Cow Creek provide direct access to deep prairie-bluff mainstem waters.',
      },
      {
        question: 'Are there salmon in Lake Oahe?',
        answer: 'Yes—chinook salmon stocked near Whitlock Bay spawn naturally at hatchery ladders and thrive in cool deep water near Oahe Dam.',
      },
      {
        question: 'Does Lake Oahe freeze completely in winter?',
        answer: 'Upper bays and central stretches freeze from December–March, though deep open water immediately above Oahe Dam often stays unfrozen longest.',
      },
    ],
  },
  TN: {
    stateCode: 'TN',
    watershedOverview:
      'Tennessee boasts deep Appalachian Tennessee Valley Authority (TVA) canyon and valley reservoirs in the east (Norris Lake, Cherokee, Douglas, Chickamauga, Watts Bar), USACE Cumberland River reservoirs in Middle Tennessee (Center Hill, Percy Priest, Old Hickory, Dale Hollow), and Reelfoot Lake—a unique natural cypress-forest lake created by the 1811–1812 New Madrid earthquakes—in western Tennessee.',
    boatingAndAisRules:
      'Tennessee Wildlife Resources Agency (TWRA) requires anyone born after January 1, 1989 to carry a TWRA Boating Safety Education Certificate. East Tennessee TVA lakes fluctuate 15–30 feet between summer recreation pool and winter flood storage.',
    fishingAndAccessNotes:
      'Chickamauga ranks among the nation’s top Florida-strain trophy largemouth lakes, Center Hill excels for deep clear-water smallmouth and walleye, and Reelfoot hosts winter bald eagle tours.',
    primaryAgencies: [
      { name: 'Tennessee Valley Authority (TVA) Lake Levels', url: 'https://www.tva.com/environment/lake-levels', role: 'Operating guides & hourly gauges' },
      { name: 'Tennessee Wildlife Resources Agency (TWRA)', url: 'https://www.tn.gov/twra/boating.html', role: 'Ramp access & boating education' },
    ],
    faqs: [
      {
        question: 'What is the largest natural lake in Tennessee?',
        answer: 'Reelfoot Lake in northwestern Tennessee (~15,000 acres) is Tennessee’s only large natural lake, formed during the 1811–1812 New Madrid earthquakes.',
      },
      {
        question: 'What is the deepest lake in Tennessee?',
        answer: 'Norris Lake and Fontana headwaters reach ~200–210 feet inside deep Cumberland-Appalachian valleys; Watauga Lake reaches ~270 ft near its dam.',
      },
      {
        question: 'Why does Norris Lake drop 20+ feet every winter?',
        answer: 'TVA lowers tributary reservoirs like Norris, Douglas, and Cherokee each autumn to capture winter mountain rainfall and prevent flooding along Chattanooga and Knoxville.',
      },
      {
        question: 'Which Tennessee lake is best for trophy largemouth bass?',
        answer: 'Lake Chickamauga near Chattanooga regularly yields 10–15 pound Florida-strain largemouth bass.',
      },
      {
        question: 'When do bald eagles gather at Reelfoot Lake?',
        answer: 'Reelfoot Lake State Park hosts one of the largest wintering bald eagle populations in the Lower 48 between December and February.',
      },
    ],
  },
  TX: {
    stateCode: 'TX',
    watershedOverview:
      'Texas holds over 180 major water-supply and flood-control reservoirs managed across regional river authorities (LCRA Highland Lakes on the Colorado River, Trinity River Authority, Sabine River Authority, Brazos River Authority, Tarrant Regional Water District) and the USACE Fort Worth & Tulsa districts, with Caddo Lake representing the state’s lone major natural lake. West and Central Texas reservoirs like Lake Travis, Amistad, Falcon, and Canyon fluctuate dramatically under multi-year drought and flash-flood swings, while East Texas Piney Woods lakes (Toledo Bend, Sam Rayburn, Lake Fork) stay far steadier.',
    boatingAndAisRules:
      'Texas Parks and Wildlife (TPWD) mandates Boater Education for anyone born on or after September 1, 1993 operating vessels over 15 horsepower. Invasive zebra mussels now inhabit dozens of Central and North Texas reservoirs—pulling drain plugs and draining livewells before leaving any ramp is strictly enforced statewide.',
    fishingAndAccessNotes:
      'Texas is famous for its ShareLunker trophy largemouth bass program anchored at Lake Fork, Lake Conroe, Sam Rayburn, and O.H. Ivie, alongside coastal-inland hybrid striped bass and blue catfish fisheries.',
    relatedGuideSlug: 'texas-lake-levels',
    primaryAgencies: [
      { name: 'Water Data For Texas (TWDB)', url: 'https://waterdatafortexas.org/reservoirs/statewide', role: 'Live % full & elevation for 120+ reservoirs' },
      { name: 'Lower Colorado River Authority (LCRA)', url: 'https://hydromet.lcra.org/', role: 'Lake Travis, Buchanan & LBJ gauges' },
      { name: 'Texas Parks & Wildlife (TPWD)', url: 'https://tpwd.texas.gov/fishboat/boat/', role: 'Boat ramp closures & AIS rules' },
    ],
    faqs: [
      {
        question: 'Which agency publishes official % full levels for Texas lakes?',
        answer: 'The Texas Water Development Board (Water Data For Texas) combines USGS and river-authority gauges to report daily storage % full and elevation across over 120 reservoirs.',
      },
      {
        question: 'What is the only natural lake in Texas?',
        answer: 'Caddo Lake on the Texas–Louisiana border—a 25,400-acre cypress wetland—is Texas’s only major natural lake (though partially regulated by an early spillway weir).',
      },
      {
        question: 'Why does Lake Travis drop lower than Sam Rayburn or Toledo Bend?',
        answer: 'Lake Travis functions as a variable water-supply basin in the semi-arid Texas Hill Country, absorbing severe Central Texas droughts whereas East Texas reservoirs sit in high-rainfall timberland.',
      },
      {
        question: 'What is the #1 trophy largemouth bass lake in Texas?',
        answer: 'Lake Fork near Quitman has produced a majority of the top 50 largest largemouth bass ever caught in Texas, alongside modern ShareLunker hotspot O.H. Ivie.',
      },
      {
        question: 'Are drain plugs mandatory to pull at Texas boat ramps?',
        answer: 'Yes. Texas state law requires boaters to pull bilge, transom, and livewell drain plugs before leaving waterbodies to stop zebra mussels and giant salvinia.',
      },
    ],
  },
  UT: {
    stateCode: 'UT',
    watershedOverview:
      'Utah splits between the hyper-saline endorheic Great Salt Lake basin (remnant of prehistoric Lake Bonneville), Bear Lake’s turquoise tectonic basin on the Idaho border, high Uinta alpine reservoirs (Strawberry, Flaming Gorge), and canyon-carved Lake Powell on the Colorado River.',
    boatingAndAisRules:
      'Utah Division of Outdoor Recreation enforces mandatory quagga mussel self-certification/decontamination at Lake Powell and statewide checkstations; afternoon canyon gusts create stiff chop across Powell and Utah Lake.',
    fishingAndAccessNotes:
      'Strawberry Reservoir leads Utah cutthroat and kokanee catches, Bear Lake offers winter dip-netting for endemic Bonneville cisco, and Great Salt Lake offers birding and floatation.',
    relatedGuideSlug: 'lake-powell-water-level-today',
    primaryAgencies: [
      { name: 'U.S. Bureau of Reclamation (Lake Powell)', url: 'https://www.usbr.gov/uc/water/crsp/cs/gcd.html', role: 'Glen Canyon & Flaming Gorge levels' },
      { name: 'Utah Division of State Parks Boating', url: 'https://stateparks.utah.gov/activities/boating/', role: 'Ramp elevations & STD mussel course' },
    ],
    faqs: [
      {
        question: 'Why is the Great Salt Lake shrinking or fluctuating?',
        answer: 'With no river outlet, the Great Salt Lake balances snowmelt inflow from the Bear, Weber, and Jordan rivers solely against agricultural diversions and desert evaporation.',
      },
      {
        question: 'Which boat ramps stay open lowest at Lake Powell?',
        answer: 'Stateline Auxiliary Ramp (Page/Wahweap) and Bullfrog North Ramp Extension operate down to roughly 3,520 feet MSL.',
      },
      {
        question: 'Why is Bear Lake turquoise blue?',
        answer: 'Tiny suspended limestone (calcium carbonate) particles scatter blue-green wavelengths across Bear Lake’s deep cold basin.',
      },
      {
        question: 'Can fish live in the Great Salt Lake?',
        answer: 'No game fish survive in its open hypersaline brine, which supports vast colonies of brine shrimp and migratory waterfowl instead.',
      },
      {
        question: 'Where is Utah’s top trout reservoir?',
        answer: 'Strawberry Reservoir at 7,600 feet elevation ranks as Utah’s #1 cold-water trout and kokanee fishery.',
      },
    ],
  },
  VT: {
    stateCode: 'VT',
    watershedOverview:
      'Vermont freshwater life centers around 490-square-mile Lake Champlain along its western border—stretching between Burlington and New York’s Adirondacks—complemented by Northeast Kingdom glacial waters like Lake Memphremagog and Lake Willoughby’s dramatic glacially carved cliffs.',
    boatingAndAisRules:
      'Strong north–south winds funnel between the Green Mountains and Adirondacks, making Lake Champlain a world-class sailing corridor capable of rapid 3-to-5-foot swells. Boater education is mandatory for operators born after Jan 1, 1974.',
    fishingAndAccessNotes:
      'Burlington, Malletts Bay, and Grand Isle host Bassmaster tournaments, landlocked salmon trolling, and lake trout fisheries via VT Fish & Wildlife public access areas.',
    relatedGuideSlug: 'best-sailing-lakes-us',
    primaryAgencies: [
      { name: 'Vermont Fish & Wildlife Access', url: 'https://vtfishandwildlife.com/', role: 'Public boat launches & bathymetry' },
      { name: 'Lake Champlain Basin Program', url: 'https://www.lcbp.org/', role: 'Water quality & AIS monitoring' },
    ],
    faqs: [
      {
        question: 'What is the deepest lake in Vermont?',
        answer: 'Lake Champlain reaches 400 feet deep between Charlotte (VT) and Essex (NY), while Lake Willoughby reaches ~308–320 ft wholly inside Vermont.',
      },
      {
        question: 'Why does wind funnel so strongly down Lake Champlain?',
        answer: 'The Adirondacks to the west and Green Mountains to the east channel north and south breezes down the 120-mile valley like a wind tunnel.',
      },
      {
        question: 'Are ferry crossings active across Lake Champlain?',
        answer: 'Yes—Lake Champlain Transportation operates year-round and seasonal vehicle ferries linking Burlington, Charlotte, and Grand Isle with New York.',
      },
      {
        question: 'Do Vermont lakes freeze for ice fishing?',
        answer: 'Northern lakes like Memphremagog, Bomoseen, and shallow Champlain bays (Malletts Bay, Missisquoi) freeze regularly in January–March, though deep broad Champlain doesn’t always freeze wall-to-wall.',
      },
      {
        question: 'Can you launch at Burlington Community Boathouse?',
        answer: 'Burlington offers Perkins Pier public ramp alongside transient mooring and sail/kayak rentals.',
      },
    ],
  },
  VA: {
    stateCode: 'VA',
    watershedOverview:
      'Virginia contains only two natural freshwater lakes (Mountain Lake and Lake Drummond inside Great Dismal Swamp), relying on major Piedmont and Blue Ridge reservoirs—Smith Mountain Lake (20,600 acres), Kerr Reservoir / Buggs Island (50,000 acres), Lake Anna, and Claytor Lake.',
    boatingAndAisRules:
      'Virginia DWR requires all motorboat operators >=10 HP regardless of age to hold a NASBLA Boater Safety Education card. Pumped-storage hydro cycling causes regular daily fluctuations at Smith Mountain and Leesville lakes.',
    fishingAndAccessNotes:
      'Smith Mountain Lake and Lake Anna lead trophy landlocked striped bass, walleye, and largemouth bass fishing with state-park concrete ramps.',
    primaryAgencies: [
      { name: 'Virginia Dept. of Wildlife Resources (DWR)', url: 'https://dwr.virginia.gov/boating/', role: 'Public ramps & boating safety cards' },
      { name: 'USACE Wilmington (Kerr Reservoir)', url: 'https://www.saw.usace.army.mil/', role: 'Kerr/Buggs Island elevation' },
    ],
    faqs: [
      {
        question: 'What is the largest lake in Virginia?',
        answer: 'John H. Kerr Reservoir (Buggs Island Lake) covers ~50,000 acres along the North Carolina border; Smith Mountain Lake (20,600 acres) is largest wholly inside Virginia.',
      },
      {
        question: 'What are Virginia’s only two natural lakes?',
        answer: 'Mountain Lake in Giles County and Lake Drummond in Chesapeake/Suffolk (Great Dismal Swamp) are Virginia’s only two natural freshwater lakes.',
      },
      {
        question: 'Why does Lake Anna have a "warm side"?',
        answer: 'Dominion Energy’s North Anna Nuclear Power Station circulates cooling water into isolated waste-heat lagoons (private side), warming seasonal winter water.',
      },
      {
        question: 'Are striped bass abundant in Smith Mountain Lake?',
        answer: 'Yes. Virginia DWR stocks striped bass heavily into deep oxygenated water at Smith Mountain Lake, regularly producing 20–40 lb fish.',
      },
      {
        question: 'Does Virginia require a boating safety course for all adults?',
        answer: 'Yes—Virginia’s mandatory phase-in completed in 2016, requiring every PWC and motorboat operator >=10 HP to pass boating safety education.',
      },
    ],
  },
  WA: {
    stateCode: 'WA',
    watershedOverview:
      'Washington showcases deep glacier-carved Cascade fjords—Lake Chelan (1,486 feet deep, third deepest in the U.S.) and Lake Crescent (624 ft)—urban glacial troughs (Lake Washington, Lake Sammamish), and massive Columbia River plateau impoundments including Franklin D. Roosevelt Lake behind Grand Coulee Dam and Banks Lake.',
    boatingAndAisRules:
      'Washington State Parks mandates a Boater Education Card for operators born on or after January 1, 1955 operating >=15 HP boats. Cold glacial/marine temperatures (45–64°F) require cold-shock immersion protection.',
    fishingAndAccessNotes:
      'Lake Washington offers sockeye and Chinook urban access alongside kokanee trolling in Chelan and walleye on Lake Roosevelt.',
    primaryAgencies: [
      { name: 'Washington Dept. of Fish & Wildlife', url: 'https://wdfw.wa.gov/places-to-go/water-access-sites', role: 'Public launches & fishing seasons' },
      { name: 'Chelan County PUD Lake Levels', url: 'https://www.chelanpud.org/parks-and-recreation/lake-chelan-lake-levels', role: 'Lake Chelan seasonal operating curve' },
    ],
    faqs: [
      {
        question: 'What is the deepest lake in Washington?',
        answer: 'Lake Chelan reaches 1,486 feet deep—placing its deepest trench 386 feet below Pacific sea level—making it 3rd deepest in the United States.',
      },
      {
        question: 'What is the largest natural lake in Washington?',
        answer: 'Lake Chelan covers 33,104 acres (largest natural lake), while Franklin D. Roosevelt Lake behind Grand Coulee Dam spans ~80,000 acres.',
      },
      {
        question: 'Can you drive to Stehekin at the north end of Lake Chelan?',
        answer: 'No. Stehekin is connected only by passenger ferry, private boat, floatplane, or wilderness trail through North Cascades National Park.',
      },
      {
        question: 'Why does Lake Crescent disallow gas boats in certain zones?',
        answer: 'Strict speed limits and clean-engine enforcement inside Olympic National Park preserve Lake Crescent’s ultra-low-nitrogen 60-foot clarity.',
      },
      {
        question: 'Are electric motors only allowed on some Washington lakes?',
        answer: 'Many smaller WDFW lowland trout lakes forbid gas engines to protect shoreline loons and paddle access.',
      },
    ],
  },
  WV: {
    stateCode: 'WV',
    watershedOverview:
      'West Virginia’s rugged Allegheny valleys rely on deep U.S. Army Corps of Engineers flood-control lakes—led by Summersville Lake (West Virginia’s largest at 2,790 acres and 327 ft deep), Sutton Lake, Stonewall Jackson, and Cheat Lake near Morgantown. Autumn drawdowns at Summersville power the world-famous Gauley Season Class V whitewater releases.',
    boatingAndAisRules:
      'WV DNR enforces mandatory Boater Education for anyone born on or after December 31, 1986. Sandstone cliff overhangs at Summersville require careful anchor watch and zero diving-from-cliffs violations (prohibited over 10 ft).',
    fishingAndAccessNotes:
      'Summersville’s clear turquoise sandstone waters attract inland scuba divers and smallmouth/walleye anglers; Battle Run and Long Point provide paved ramps.',
    primaryAgencies: [
      { name: 'USACE Huntington District (Summersville)', url: 'https://www.lrh.usace.army.mil/', role: 'Summersville & Sutton elevation/Gauley flow' },
      { name: 'WV Division of Natural Resources', url: 'https://wvdnr.gov/boating/', role: 'Ramp guide & fishing licenses' },
    ],
    faqs: [
      {
        question: 'What is the largest lake in West Virginia?',
        answer: 'Summersville Lake in Nicholas County covers ~2,790 acres at summer pool with 60 miles of shoreline, ranking as West Virginia’s largest lake.',
      },
      {
        question: 'Why does Summersville Lake drop in September?',
        answer: 'USACE releases stored water over six autumn weekends to reach winter flood-control pool while fueling world-famous Gauley River whitewater rafting.',
      },
      {
        question: 'Why is Summersville Lake called the Little Bahamas of the East?',
        answer: 'Clean Gauley headwaters and non-silt sandstone geology give the water 20–45 foot turquoise visibility ideal for scuba diving.',
      },
      {
        question: 'Is cliff jumping legal at Summersville Lake?',
        answer: 'No. Jumping or diving from rock cliffs higher than 10 feet is illegal on USACE Summersville lands due to submerged rock hazards.',
      },
      {
        question: 'Where can you boat near Morgantown WV?',
        answer: 'Cheat Lake (1,730 acres) along the Pennsylvania line offers marina slips, kayaking, and Sunset Beach access.',
      },
    ],
  },
  WI: {
    stateCode: 'WI',
    watershedOverview:
      'Wisconsin counts over 15,000 documented inland glacial lakes alongside two Great Lakes coastlines (Lake Michigan including Door County & Milwaukee, plus Lake Superior’s Apostle Islands). Lake Winnebago (137,708 acres) leads inland size, complemented by Madison’s Yahara Chain (Mendota, Monona), Pewaukee, Geneva, and northern Vilas/Oneida counties’ dense glacial kettles.',
    boatingAndAisRules:
      'Wisconsin DNR mandates Boater Safety Education for anyone born on or after January 1, 1989 and enforces strict Clean Boats, Clean Waters trailer drain checks at public boat landings.',
    fishingAndAccessNotes:
      'Lake Winnebago supports North America’s largest self-sustaining lake sturgeon population and February spearing season; Vilas County excels for trophy muskellunge.',
    relatedGuideSlug: 'ice-thickness-safety-chart',
    primaryAgencies: [
      { name: 'Wisconsin DNR Lake Finder & Boat Launches', url: 'https://dnr.wisconsin.gov/topic/Lakes', role: 'Lake contours & AIS boat checks' },
      { name: 'Wisconsin DNR Boating Regulations', url: 'https://dnr.wisconsin.gov/topic/Boat', role: 'Safety rules & no-wake ordinances' },
    ],
    faqs: [
      {
        question: 'What is the largest inland lake in Wisconsin?',
        answer: 'Lake Winnebago spans 137,708 acres (~215 sq mi) across Winnebago, Calumet, and Fond du Lac counties.',
      },
      {
        question: 'What is the deepest inland lake in Wisconsin?',
        answer: 'Big Green Lake in Green Lake County reaches 236 feet deep—Wisconsin’s deepest natural inland lake.',
      },
      {
        question: 'How many lakes are in Wisconsin?',
        answer: 'Wisconsin officially documents over 15,000 inland lakes, with the highest concentration in Vilas and Oneida counties.',
      },
      {
        question: 'When is Lake Winnebago sturgeon spearing season?',
        answer: 'Lake Winnebago holds a tightly regulated winter sturgeon spearing season beginning on the second Saturday of February.',
      },
      {
        question: 'Where are the best sailing harbors on Lake Michigan in Wisconsin?',
        answer: 'Milwaukee (McKinley Marina), Racine, Sheboygan, Port Washington, and Door County bays (Sturgeon Bay, Sister Bay) lead Wisconsin Lake Michigan sailing.',
      },
    ],
  },
  WY: {
    stateCode: 'WY',
    watershedOverview:
      'Wyoming crowns the Continental Divide, hosting Yellowstone Lake—the largest high-altitude lake above 7,000 feet in North America (84,480 acres at 7,732 ft MSL over active underwater hydrothermal geysers)—alongside Grand Teton’s Jackson Lake, Flaming Gorge’s northern reaches, and Wind River/North Platte irrigation reservoirs like Alcova and Seminoe.',
    boatingAndAisRules:
      'Wyoming Game and Fish operates mandatory highway AIS check stations statewide and requires all watercraft on Yellowstone National Park waters to pass park-specific NPS AIS inspections and hold a Park Boat Permit.',
    fishingAndAccessNotes:
      'Yellowstone Lake preserves native Yellowstone cutthroat trout, while Flaming Gorge and Alcova deliver trophy Mackinaw, kokanee, and rainbow trout.',
    primaryAgencies: [
      { name: 'Wyoming Game & Fish Dept. (Boating & AIS)', url: 'https://wgfd.wyo.gov/fishing-and-boating', role: 'AIS decals & reservoir ramps' },
      { name: 'National Park Service (Yellowstone Boating)', url: 'https://www.nps.gov/yell/planyourvisit/boating.htm', role: 'Yellowstone Lake permits & Bridge Bay' },
    ],
    faqs: [
      {
        question: 'What is the largest lake in Wyoming?',
        answer: 'Yellowstone Lake (~84,480 acres) inside Yellowstone National Park is Wyoming’s largest natural lake.',
      },
      {
        question: 'Do you need a special boat permit inside Yellowstone National Park?',
        answer: 'Yes. Every motorized boat, canoe, and kayak entering Yellowstone Lake or Lewis Lake must pass an NPS aquatic invasive species inspection and purchase a park boat permit.',
      },
      {
        question: 'Are personal watercraft (jet skis) allowed on Yellowstone or Jackson Lake?',
        answer: 'No. Jet skis / personal watercraft are prohibited on all waters inside Yellowstone and Grand Teton national parks, though allowed on state reservoirs like Alcova and Flaming Gorge.',
      },
      {
        question: 'What is the maximum depth of Yellowstone Lake?',
        answer: 'Yellowstone Lake plunges to approximately 410 feet deep across its East and West Thumb hydrothermal basins.',
      },
      {
        question: 'Does Yellowstone Lake freeze completely in winter?',
        answer: 'Yes—except immediately over boiling thermal vents, Yellowstone Lake freezes 2 to 3 feet thick from late December until May or June.',
      },
    ],
  },
};
