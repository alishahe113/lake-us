const fs = require('fs');

const stateInfo = {
  AL: { name: 'Alabama', lat: 32.8067, lon: -86.7911, fish: ['Largemouth Bass', 'Spotted Bass', 'Black Crappie', 'Channel Catfish', 'Bluegill', 'Striped Bass'], elev: 500 },
  AK: { name: 'Alaska', lat: 61.3707, lon: -152.4044, fish: ['Sockeye Salmon', 'Coho Salmon', 'Rainbow Trout', 'Arctic Char', 'Northern Pike', 'Lake Trout'], elev: 1200 },
  AZ: { name: 'Arizona', lat: 34.0489, lon: -111.0937, fish: ['Largemouth Bass', 'Smallmouth Bass', 'Striped Bass', 'Channel Catfish', 'Crappie', 'Rainbow Trout'], elev: 2200 },
  AR: { name: 'Arkansas', lat: 35.2010, lon: -91.8318, fish: ['Largemouth Bass', 'Striped Bass', 'Walleye', 'Crappie', 'Channel Catfish', 'White Bass'], elev: 600 },
  CA: { name: 'California', lat: 36.7783, lon: -119.4179, fish: ['Rainbow Trout', 'Largemouth Bass', 'Smallmouth Bass', 'Spotted Bass', 'Crappie', 'Catfish'], elev: 1500 },
  CO: { name: 'Colorado', lat: 39.5501, lon: -105.7821, fish: ['Rainbow Trout', 'Brown Trout', 'Kokanee Salmon', 'Lake Trout', 'Walleye', 'Smallmouth Bass'], elev: 7500 },
  CT: { name: 'Connecticut', lat: 41.6032, lon: -73.0877, fish: ['Largemouth Bass', 'Smallmouth Bass', 'Brown Trout', 'Rainbow Trout', 'Chain Pickerel', 'Yellow Perch'], elev: 450 },
  DE: { name: 'Delaware', lat: 38.9108, lon: -75.5277, fish: ['Largemouth Bass', 'Bluegill', 'Black Crappie', 'Channel Catfish', 'Chain Pickerel'], elev: 50 },
  FL: { name: 'Florida', lat: 27.6648, lon: -81.5158, fish: ['Florida Strain Largemouth Bass', 'Black Crappie (Speck)', 'Bluegill', 'Redear Sunfish', 'Channel Catfish'], elev: 75 },
  GA: { name: 'Georgia', lat: 32.1656, lon: -82.9001, fish: ['Largemouth Bass', 'Spotted Bass', 'Striped Bass', 'Black Crappie', 'Channel Catfish', 'Walleye'], elev: 850 },
  HI: { name: 'Hawaii', lat: 19.8968, lon: -155.5828, fish: ['Tucunare (Peacock Bass)', 'Largemouth Bass', 'Channel Catfish', 'Bluegill', 'Tilapia'], elev: 800 },
  ID: { name: 'Idaho', lat: 44.0682, lon: -114.7420, fish: ['Rainbow Trout', 'Cutthroat Trout', 'Kokanee Salmon', 'Smallmouth Bass', 'Chinook Salmon', 'Lake Trout'], elev: 3500 },
  IL: { name: 'Illinois', lat: 40.6331, lon: -89.3985, fish: ['Largemouth Bass', 'Crappie', 'Channel Catfish', 'Walleye', 'Bluegill', 'White Bass'], elev: 600 },
  IN: { name: 'Indiana', lat: 40.2672, lon: -86.1349, fish: ['Largemouth Bass', 'Smallmouth Bass', 'Walleye', 'Crappie', 'Channel Catfish', 'Bluegill'], elev: 750 },
  IA: { name: 'Iowa', lat: 41.8780, lon: -93.0977, fish: ['Walleye', 'Channel Catfish', 'Largemouth Bass', 'Crappie', 'Northern Pike', 'Bluegill'], elev: 1000 },
  KS: { name: 'Kansas', lat: 39.0119, lon: -98.4842, fish: ['Walleye', 'Wiper (Hybrid Striped Bass)', 'White Bass', 'Channel Catfish', 'Crappie', 'Largemouth Bass'], elev: 1400 },
  KY: { name: 'Kentucky', lat: 37.8393, lon: -84.2700, fish: ['Largemouth Bass', 'Smallmouth Bass', 'Kentucky Spotted Bass', 'Crappie', 'Muskellunge', 'Catfish'], elev: 800 },
  LA: { name: 'Louisiana', lat: 30.9843, lon: -91.9623, fish: ['Largemouth Bass', 'Black Crappie (Sac-a-lait)', 'Bluegill', 'Channel Catfish', 'Warmouth'], elev: 100 },
  ME: { name: 'Maine', lat: 45.2538, lon: -69.4455, fish: ['Landlocked Atlantic Salmon', 'Brook Trout', 'Lake Trout (Togue)', 'Smallmouth Bass', 'White Perch'], elev: 900 },
  MD: { name: 'Maryland', lat: 39.0458, lon: -76.6413, fish: ['Smallmouth Bass', 'Largemouth Bass', 'Walleye', 'Yellow Perch', 'Northern Pike', 'Brown Trout'], elev: 1200 },
  MA: { name: 'Massachusetts', lat: 42.4072, lon: -71.3824, fish: ['Largemouth Bass', 'Smallmouth Bass', 'Lake Trout', 'Rainbow Trout', 'Chain Pickerel', 'Yellow Perch'], elev: 650 },
  MI: { name: 'Michigan', lat: 44.3148, lon: -85.6024, fish: ['Smallmouth Bass', 'Walleye', 'Northern Pike', 'Muskellunge', 'Yellow Perch', 'Lake Trout'], elev: 800 },
  MN: { name: 'Minnesota', lat: 46.7296, lon: -94.6859, fish: ['Walleye', 'Northern Pike', 'Muskellunge', 'Smallmouth Bass', 'Largemouth Bass', 'Black Crappie'], elev: 1200 },
  MS: { name: 'Mississippi', lat: 32.3547, lon: -89.3985, fish: ['Trophy Black Crappie', 'Largemouth Bass', 'Blue Catfish', 'Channel Catfish', 'Redear Sunfish'], elev: 300 },
  MO: { name: 'Missouri', lat: 37.9643, lon: -91.8318, fish: ['Largemouth Bass', 'Spotted Bass', 'Crappie', 'White Bass', 'Channel Catfish', 'Paddlefish'], elev: 800 },
  MT: { name: 'Montana', lat: 46.8797, lon: -110.3626, fish: ['Rainbow Trout', 'Cutthroat Trout', 'Brown Trout', 'Lake Trout', 'Walleye', 'Kokanee Salmon'], elev: 3800 },
  NE: { name: 'Nebraska', lat: 41.4925, lon: -99.9018, fish: ['Walleye', 'Wiper', 'Channel Catfish', 'White Bass', 'Northern Pike', 'Largemouth Bass'], elev: 2400 },
  NV: { name: 'Nevada', lat: 38.8026, lon: -116.4194, fish: ['Lahontan Cutthroat Trout', 'Rainbow Trout', 'Striped Bass', 'Largemouth Bass', 'Channel Catfish'], elev: 4200 },
  NH: { name: 'New Hampshire', lat: 43.1939, lon: -71.5724, fish: ['Landlocked Salmon', 'Lake Trout', 'Smallmouth Bass', 'Rainbow Trout', 'Chain Pickerel'], elev: 850 },
  NJ: { name: 'New Jersey', lat: 40.0583, lon: -74.4057, fish: ['Largemouth Bass', 'Smallmouth Bass', 'Muskellunge', 'Walleye', 'Channel Catfish', 'Yellow Perch'], elev: 500 },
  NM: { name: 'New Mexico', lat: 34.5199, lon: -105.8701, fish: ['Walleye', 'White Bass', 'Largemouth Bass', 'Channel Catfish', 'Rainbow Trout', 'Kokanee'], elev: 4600 },
  NY: { name: 'New York', lat: 43.2994, lon: -74.2179, fish: ['Smallmouth Bass', 'Walleye', 'Lake Trout', 'Northern Pike', 'Atlantic Salmon', 'Yellow Perch'], elev: 1100 },
  NC: { name: 'North Carolina', lat: 35.7596, lon: -79.0193, fish: ['Largemouth Bass', 'Striped Bass', 'Crappie', 'Catfish', 'Smallmouth Bass', 'Walleye'], elev: 900 },
  ND: { name: 'North Dakota', lat: 47.5515, lon: -101.0020, fish: ['Walleye', 'Northern Pike', 'Yellow Perch', 'Smallmouth Bass', 'Chinook Salmon', 'White Bass'], elev: 1600 },
  OH: { name: 'Ohio', lat: 40.4173, lon: -82.9071, fish: ['Walleye', 'Largemouth Bass', 'Muskellunge', 'Crappie', 'Channel Catfish', 'Saugeye'], elev: 850 },
  OK: { name: 'Oklahoma', lat: 35.0078, lon: -97.0929, fish: ['Largemouth Bass', 'Smallmouth Bass', 'Striped Bass', 'White Bass', 'Crappie', 'Blue Catfish'], elev: 900 },
  OR: { name: 'Oregon', lat: 43.8041, lon: -120.5542, fish: ['Rainbow Trout', 'Kokanee Salmon', 'Largemouth Bass', 'Smallmouth Bass', 'Brown Trout', 'Crappie'], elev: 3200 },
  PA: { name: 'Pennsylvania', lat: 41.2033, lon: -77.1945, fish: ['Smallmouth Bass', 'Largemouth Bass', 'Walleye', 'Muskellunge', 'Striped Bass', 'Yellow Perch'], elev: 1200 },
  PR: { name: 'Puerto Rico', lat: 18.2208, lon: -66.5901, fish: ['Peacock Bass (Tucunare)', 'Largemouth Bass', 'Channel Catfish', 'Tilapia', 'Bluegill'], elev: 950 },
  RI: { name: 'Rhode Island', lat: 41.5801, lon: -71.4774, fish: ['Largemouth Bass', 'Northern Pike', 'Chain Pickerel', 'Yellow Perch', 'Brown Trout'], elev: 150 },
  SC: { name: 'South Carolina', lat: 33.8361, lon: -81.1637, fish: ['Striped Bass', 'Largemouth Bass', 'Black Crappie', 'Blue Catfish', 'White Bass'], elev: 500 },
  SD: { name: 'South Dakota', lat: 43.9695, lon: -99.9018, fish: ['Walleye', 'Smallmouth Bass', 'Northern Pike', 'Chinook Salmon', 'Catfish', 'Yellow Perch'], elev: 1600 },
  TN: { name: 'Tennessee', lat: 35.5175, lon: -86.5804, fish: ['Smallmouth Bass', 'Largemouth Bass', 'Walleye', 'Crappie', 'Striped Bass', 'Sauger'], elev: 900 },
  TX: { name: 'Texas', lat: 31.9686, lon: -99.9018, fish: ['Trophy Largemouth Bass', 'Striped Bass', 'White Bass', 'Blue Catfish', 'Crappie', 'Alligator Gar'], elev: 800 },
  UT: { name: 'Utah', lat: 39.3210, lon: -111.0937, fish: ['Rainbow Trout', 'Cutthroat Trout', 'Smallmouth Bass', 'Kokanee Salmon', 'Lake Trout', 'Tiger Trout'], elev: 5800 },
  VT: { name: 'Vermont', lat: 44.5588, lon: -72.5778, fish: ['Lake Trout', 'Landlocked Salmon', 'Smallmouth Bass', 'Northern Pike', 'Walleye', 'Yellow Perch'], elev: 850 },
  VA: { name: 'Virginia', lat: 37.4316, lon: -78.6569, fish: ['Striped Bass', 'Largemouth Bass', 'Smallmouth Bass', 'Black Crappie', 'Walleye', 'Catfish'], elev: 750 },
  WA: { name: 'Washington', lat: 47.7511, lon: -120.7401, fish: ['Rainbow Trout', 'Kokanee Salmon', 'Smallmouth Bass', 'Largemouth Bass', 'Walleye', 'Cutthroat Trout'], elev: 1400 },
  WV: { name: 'West Virginia', lat: 38.5976, lon: -80.4549, fish: ['Smallmouth Bass', 'Walleye', 'Muskellunge', 'Trout', 'Channel Catfish', 'Crappie'], elev: 1500 },
  WI: { name: 'Wisconsin', lat: 43.7844, lon: -88.7879, fish: ['Walleye', 'Muskellunge', 'Smallmouth Bass', 'Northern Pike', 'Yellow Perch', 'Largemouth Bass'], elev: 900 },
  WY: { name: 'Wyoming', lat: 43.0759, lon: -107.2902, fish: ['Rainbow Trout', 'Cutthroat Trout', 'Brown Trout', 'Lake Trout (Mackinaw)', 'Walleye', 'Burbot'], elev: 6200 }
};

const parsed = JSON.parse(fs.readFileSync('parsed_lakes.json', 'utf-8'));

function slugify(name, stateCode) {
  return (name + ' ' + stateCode)
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

console.log('Sample parsed lake:', parsed[0]);
console.log('Sample slug:', slugify(parsed[0].name, parsed[0].stateCode));
