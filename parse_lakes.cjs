const fs = require('fs');

const raw = `Big Lake	Natural lake	3085	AK
Aliceville Lake	Reservoir	8300	AL
Bankhead Lake	Reservoir	9200	AL
Bear Creek Lake	Reservoir	670	AL
Cedar Creek Lake	Reservoir	4200	AL
Demopolis Lake	Reservoir	10000	AL
Holt Lake	Reservoir	3296	AL
Lake Guntersville	Reservoir	67900	AL
Lake Harris	Reservoir	9780	AL
Lake Jordan	Reservoir	6800	AL
Lake Martin	Reservoir	41150	AL
Lake Mitchell	Reservoir	5850	AL
Lake Tuscaloosa	Reservoir	5885	AL
Lay Lake	Reservoir	12000	AL
Lewis Smith Lake	Reservoir	21200	AL
Little Bear Creek Lake	Reservoir	1560	AL
Logan Martin Lake	Reservoir	15263	AL
Neely Henry Lake	Reservoir	11200	AL
R.E. "Bob" Woodruff Lake	Reservoir	12510	AL
Thurlow Lake	Reservoir	574	AL
Upper Bear Creek Lake	Reservoir	1850	AL
Walter F. George Lake	Reservoir	45181	AL
Weiss Lake	Reservoir	30200	AL
Wheeler Lake	Reservoir	67070	AL
William "Bill" Dannelly	Reservoir	17200	AL
Wilson Lake	Reservoir	15500	AL
Yates Lake	Reservoir	2000	AL
Beaver Lake	Reservoir	28200	AR
Blue Mountain Lake	Reservoir	2890	AR
Bull Shoals Lake	Reservoir	45440	AR
De Queen Lake	Reservoir	1680	AR
DeGray Lake	Reservoir	13800	AR
Dierks Lake	Reservoir	1360	AR
Gillham Lake	Reservoir	1370	AR
Greers Ferry Lake	Reservoir	31500	AR
Lake Catherine	Reservoir	1940	AR
Lake Dardanelle	Reservoir	34300	AR
Lake Erling	Reservoir	7000	AR
Lake Greeson	Reservoir	7260	AR
Lake Hamilton	Reservoir	7200	AR
Lake Maumelle	Reservoir	8900	AR
Lake Ouachita	Reservoir	40100	AR
Millwood Lake	Reservoir	29200	AR
Nimrod Lake	Reservoir	3236	AR
Norfork Lake	Reservoir	22000	AR
Alamo Lake	Reservoir	3665	AZ
Apache Lake	Reservoir	2568	AZ
Bartlett Lake	Reservoir	2815	AZ
C.C. Cragin Reservoir	Reservoir	198	AZ
Canyon Lake	Reservoir	950	AZ
Horseshoe Lake	Reservoir	3656	AZ
Imperial Reservoir	Reservoir	5756	AZ
Lake Havasu	Reservoir	19300	AZ
Lake Pleasant	Reservoir	9970	AZ
Lake Powell	Reservoir	161390	AZ
Lyman Lake	Reservoir	1500	AZ
Saguaro Lake	Reservoir	1264	AZ
San Carlos Lake	Reservoir	19500	AZ
Theodore Roosevelt Lake	Reservoir	21493	AZ
Antelope Lake	Reservoir	931	CA
Bass Lake	Reservoir	1166	CA
Beardsley Lake	Reservoir	720	CA
Big Bear Lake	Reservoir	2971	CA
Black Butte Lake	Reservoir	4460	CA
Boca Reservoir	Reservoir	980	CA
Bridgeport Reservoir	Reservoir	3150	CA
Bucks Lake	Reservoir	1827	CA
Calaveras Reservoir	Reservoir	1450	CA
Calero Reservoir	Reservoir	349	CA
Camanche Reservoir	Reservoir	7700	CA
Camp Far West Reservoir	Reservoir	2000	CA
Castaic Lake	Reservoir	2235	CA
Cherry Lake	Reservoir	1600	CA
Clear Lake	Natural lake	43785	CA
Courtright	Reservoir	1630	CA
Diamond Valley Lake	Reservoir	4500	CA
Don Pedro	Reservoir	12960	CA
Donner Lake	Natural lake	840	CA
Eastman Lake	Reservoir	1780	CA
El Capitan	Reservoir	1530	CA
Englebright Lake	Reservoir	815	CA
Folsom Lake	Reservoir	11450	CA
Fordyce Lake	Reservoir	716	CA
French Meadows	Reservoir	1408	CA
Frenchman Lake	Reservoir	1580	CA
Hensley Lake	Reservoir	1500	CA
Hetch Hetchy	Reservoir	1972	CA
Huntington Lake	Reservoir	1441	CA
Ice House	Reservoir	650	CA
Independence Lake	Reservoir	700	CA
Indian Valley	Reservoir	3800	CA
Keswick	Reservoir	630	CA
Lake Almanor	Reservoir	28000	CA
Lake Berryessa	Reservoir	20700	CA
Lake Cachuma	Reservoir	3250	CA
Lake Casitas	Reservoir	2760	CA
Lake Davis	Reservoir	4025	CA
Lake Del Valle	Reservoir	708	CA
Lake Eleanor	Reservoir	953	CA
Lake Isabella	Reservoir	11000	CA
Lake Kaweah	Reservoir	2154	CA
Lake McClure	Reservoir	7147	CA
Lake Mendocino	Reservoir	1922	CA
Lake Nacimiento	Reservoir	5400	CA
Lake Natoma	Reservoir	500	CA
Lake Oroville	Reservoir	15805	CA
Lake Perris	Reservoir	2200	CA
Lake Pillsbury	Reservoir	2280	CA
Lake Piru	Reservoir	1240	CA
Lake San Antonio	Reservoir	5500	CA
Lake Shastina	Reservoir	1800	CA
Lake Skinner	Reservoir	1400	CA
Lake Sonoma	Reservoir	2700	CA
Lake Tahoe	Natural lake	122200	CA
Lake Tulloch	Reservoir	1260	CA
Lake Yosemite	Reservoir	500	CA
Lewiston Lake	Reservoir	750	CA
Loon Lake	Reservoir	1100	CA
Lopez Lake	Reservoir	974	CA
Los Banos	Reservoir	410	CA
Lower Bear River	Reservoir	727	CA
Lower Crystal Springs	Reservoir	1323	CA
Martis Creek Lake	Reservoir	70	CA
Millerton Lake	Reservoir	4900	CA
New Bullards Bar	Reservoir	4790	CA
New Hogan Lake	Reservoir	4410	CA
New Melones Lake	Reservoir	12500	CA
Pardee	Reservoir	2134	CA
Pine Flat Lake	Reservoir	5970	CA
Prosser Creek	Reservoir	740	CA
Pyramid Lake	Reservoir	1297	CA
Rollins Lake	Reservoir	825	CA
Salton Sea	Natural lake	203520	CA
San Luis	Reservoir	12700	CA
San Vicente	Reservoir	1600	CA
Scotts Flat	Reservoir	850	CA
Shasta Lake	Reservoir	30000	CA
Silverwood Lake	Reservoir	976	CA
Sly Creek	Reservoir	562	CA
Stampede	Reservoir	3340	CA
Success Lake	Reservoir	2450	CA
Thermalito Forebay	Reservoir	300	CA
Trinity Lake	Reservoir	16400	CA
Union Valley	Reservoir	2890	CA
Uvas	Reservoir	270	CA
Vail Lake	Reservoir	1030	CA
Whiskeytown Lake	Reservoir	3220	CA
Antero Reservoir	Reservoir	2500	CO
Blue Mesa Reservoir	Reservoir	9180	CO
Boulder Reservoir	Reservoir	700	CO
Carter Lake	Reservoir	1110	CO
Chatfield Reservoir	Reservoir	1500	CO
Cheesman Lake	Reservoir	877	CO
Cherry Creek Reservoir	Reservoir	880	CO
Crawford Reservoir	Reservoir	406	CO
Dillon Reservoir	Reservoir	3233	CO
Eleven Mile Canyon Reservoir	Reservoir	3405	CO
Fruitgrowers Reservoir	Reservoir	476	CO
Grand Lake	Natural lake	507	CO
Green Mountain Reservoir	Reservoir	2125	CO
Gross Reservoir	Reservoir	440	CO
Horsetooth Reservoir	Reservoir	1899	CO
Jackson Gulch	Reservoir	217	CO
John Martin	Reservoir	11658	CO
Lake Estes	Reservoir	185	CO
Lake Granby	Reservoir	7260	CO
Lake Nighthorse	Reservoir	1500	CO
Lemon	Reservoir	622	CO
Marston Lake	Reservoir	652	CO
McPhee	Reservoir	4470	CO
Paonia	Reservoir	334	CO
Pearl Lake	Reservoir	167	CO
Pinewood	Reservoir	97	CO
Platoro	Reservoir	990	CO
Pueblo	Reservoir	4646	CO
Ralston	Reservoir	160	CO
Ridgway	Reservoir	1065	CO
Rifle Gap	Reservoir	359	CO
Ruedi	Reservoir	1000	CO
Shadow Mountain Lake	Reservoir	1346	CO
Silver Jack	Reservoir	293	CO
Skaguay	Reservoir	88	CO
Spinney Mountain	Reservoir	2520	CO
Standley Lake	Reservoir	1063	CO
Strontia Springs	Reservoir	98	CO
Taylor Park	Reservoir	2000	CO
Trinidad Lake	Reservoir	589	CO
Turquoise Lake	Reservoir	1780	CO
Twin Lakes	Reservoir	2700	CO
Union	Reservoir	717	CO
Vallecito	Reservoir	2720	CO
Vega	Reservoir	900	CO
Williams Fork	Reservoir	1860	CO
Willow Creek	Reservoir	303	CO
Wolford Mountain	Reservoir	1550	CO
Bantam Lake	Natural lake	947	CT
Candlewood Lake	Natural lake	5420	CT
Colebrook River Lake	Reservoir	750	CT
Coventry Lake	Natural lake	373	CT
East Twin Lake	Natural lake	569	CT
Lake Quassapaug	Natural lake	296	CT
Lake Waramaug	Natural lake	656	CT
Mansfield Hollow Lake	Reservoir	450	CT
West Thompson Lake	Reservoir	239	CT
Lums Pond		189	DE
Alligator Lake	Natural lake	3484	FL
Crescent Lake	Natural lake	15960	FL
East Lake Tohopekaliga	Natural lake	11968	FL
Lake Apopka	Natural lake	30800	FL
Lake Bradford	Natural lake	178	FL
Lake Center	Natural lake	351	FL
Lake Cypress	Natural lake	3192	FL
Lake Dora	Natural lake	4475	FL
Lake Eustis	Natural lake	7773	FL
Lake Gentry	Natural lake	1799	FL
Lake George	Natural lake	46000	FL
Lake Harris	Natural lake	13788	FL
Lake Hatchineha	Natural lake	5872	FL
Lake Istokpoga	Natural lake	27692	FL
Lake Kissimmee	Natural lake	34948	FL
Lake Lizzie	Natural lake	787	FL
Lake Marian	Natural lake	5739	FL
Lake Marion	Natural lake	3021	FL
Lake Mary Jane	Natural lake	1050	FL
Lake Minneola	Natural lake	1907	FL
Lake Monroe	Natural lake	9406	FL
Lake Okeechobee	Natural lake	448000	FL
Lake Panasoffkee	Natural lake	4820	FL
Lake Rosalie	Natural lake	4537	FL
Lake Talquin	Reservoir	8800	FL
Lake Tohopekaliga	Natural lake	18810	FL
Lake Trafford	Natural lake	1500	FL
Lake Weir	Natural lake	5685	FL
Lake Weohyakapka (Walk-in-Water)	Natural lake	7528	FL
Lochloosa Lake	Natural lake	5700	FL
Newnans Lake	Natural lake	7200	FL
Orange Lake	Natural lake	12550	FL
Trout Lake	Natural lake	275	FL
Blue Ridge Lake	Reservoir	3290	GA
Carters Lake	Reservoir	3220	GA
Chatuge Lake	Reservoir	7000	GA
J. Strom Thurmond Lake	Reservoir	71100	GA
Jackson Lake	Reservoir	4750	GA
Lake Allatoona	Reservoir	12010	GA
Lake Blackshear	Reservoir	8500	GA
Lake Burton	Reservoir	2775	GA
Lake Harding	Reservoir	5850	GA
Lake Horton	Reservoir	780	GA
Lake Kedron	Reservoir	235	GA
Lake Lanier	Reservoir	38000	GA
Lake McIntosh	Reservoir	650	GA
Lake Nottely	Reservoir	4180	GA
Lake Oconee	Reservoir	19071	GA
Lake Rabun	Reservoir	835	GA
Lake Seminole	Reservoir	37500	GA
Lake Sinclair	Reservoir	15330	GA
Randy Poynter Lake	Reservoir	650	GA
Seed Lake	Reservoir	240	GA
Tallulah Falls Lake	Reservoir	63	GA
Tugalo Lake	Reservoir	597	GA
West Point Lake	Reservoir	25900	GA
Yonah Lake	Reservoir	325	GA
Wahiawa Reservoir (Lake Wilson)	Reservoir	302	HI
Big Spirit Lake	Natural lake	5684	IA
Black Hawk Lake	Natural lake	957	IA
Clear Lake	Natural lake	3684	IA
Coralville Lake	Reservoir	5430	IA
Lake Macbride	Reservoir	940	IA
Lake Panorama	Reservoir	1270	IA
Lake Red Rock	Reservoir	15250	IA
Rathbun Lake	Reservoir	11000	IA
Saylorville Lake	Reservoir	5950	IA
Storm Lake	Natural lake	3097	IA
West Lake Okoboji	Natural lake	3847	IA
American Falls Reservoir	Reservoir	56000	ID
Anderson Ranch Reservoir	Reservoir	4815	ID
Arrowrock Reservoir	Reservoir	3100	ID
Blackfoot Reservoir	Reservoir	16900	ID
Brownlee Reservoir	Reservoir	15000	ID
C.J. Strike Reservoir	Reservoir	7500	ID
Deadwood Reservoir	Reservoir	3180	ID
Dworshak Reservoir	Reservoir	17090	ID
Henrys Lake	Natural lake	6078	ID
Island Park Reservoir	Reservoir	7280	ID
Lake Cascade	Reservoir	27700	ID
Lake Coeur d'Alene	Natural lake	31800	ID
Lake Lowell	Reservoir	9025	ID
Lake Pend Oreille	Natural lake	94720	ID
Lake Waha	Reservoir	91	ID
Lake Walcott	Reservoir	11000	ID
Little Wood River	Reservoir	572	ID
Lucky Peak Lake	Reservoir	3019	ID
Mackay	Reservoir	1392	ID
Magic	Reservoir	3740	ID
Mann Creek	Reservoir	283	ID
Palisades	Reservoir	16000	ID
Payette Lake	Natural lake	5330	ID
Priest Lake	Natural lake	23335	ID
Redfish Lake	Natural lake	1505	ID
Ririe	Reservoir	1500	ID
Carlyle Lake	Reservoir	26000	IL
Clinton Lake	Reservoir	4900	IL
Crab Orchard Lake	Reservoir	6965	IL
Devils Kitchen Lake	Reservoir	810	IL
Fox Chain o'Lakes	Natural lake	6500	IL
Lake Decatur	Reservoir	2800	IL
Lake Mattoon	Reservoir	1050	IL
Lake Shelbyville	Reservoir	11100	IL
Lake Springfield	Reservoir	3965	IL
Little Grassy Lake	Reservoir	1200	IL
Rend Lake	Reservoir	18900	IL
Brookville Lake	Reservoir	5248	IN
Cataract Lake	Reservoir	1400	IN
Cecil M. Harden Lake	Reservoir	2060	IN
Cedar Lake	Natural lake	781	IN
Clear Lake	Natural lake	800	IN
Eagle Creek Reservoir	Reservoir	1350	IN
Geist Reservoir	Reservoir	1900	IN
Hamilton Lake	Natural lake	800	IN
J. Edward Roush Lake	Reservoir	900	IN
Lake Freeman	Reservoir	1547	IN
Lake Lemon	Reservoir	1650	IN
Lake Maxinkuckee	Natural lake	1864	IN
Lake Monroe	Reservoir	10750	IN
Lake Shafer	Reservoir	1290	IN
Lake Wawasee	Natural lake	3060	IN
Mississinewa Lake	Reservoir	3180	IN
Morse	Reservoir	1500	IN
Patoka Lake	Reservoir	8800	IN
Prairie Creek	Reservoir	1275	IN
Salamonie Lake	Reservoir	2855	IN
Sylvan Lake	Natural lake	669	IN
Big Hill Lake	Reservoir	1240	KS
Cedar Bluff Reservoir	Reservoir	6869	KS
Cheney Reservoir	Reservoir	9550	KS
Clinton Lake	Reservoir	7000	KS
Council Grove Lake	Reservoir	3235	KS
El Dorado Lake	Reservoir	8000	KS
Elk City Lake	Reservoir	4118	KS
Fall River Lake	Reservoir	2450	KS
Hillsdale Lake	Reservoir	4580	KS
Horsethief Reservoir	Reservoir	450	KS
John Redmond Reservoir	Reservoir	9400	KS
Kanopolis Lake	Reservoir	3406	KS
Keith Sebelius Lake	Reservoir	2181	KS
Kirwin Reservoir	Reservoir	5079	KS
Lake Shawnee	Reservoir	416	KS
Lovewell	Reservoir	2986	KS
Marion	Reservoir	6160	KS
Melvern Lake	Reservoir	6930	KS
Milford Lake	Reservoir	15700	KS
Perry Lake	Reservoir	11146	KS
Pomona Lake	Reservoir	4000	KS
Toronto Lake	Reservoir	2880	KS
Tuttle Creek Lake	Reservoir	12500	KS
Waconda Lake	Reservoir	12586	KS
Webster	Reservoir	3767	KS
Wilson Lake	Reservoir	9045	KS
Barren River Lake	Reservoir	10100	KY
Buckhorn Lake	Reservoir	1230	KY
Carr Creek Lake	Reservoir	710	KY
Cave Run Lake	Reservoir	8270	KY
Dewey Lake	Reservoir	1100	KY
Fishtrap Lake	Reservoir	1131	KY
Grayson Lake	Reservoir	1510	KY
Green River Lake	Reservoir	8210	KY
Herrington Lake	Reservoir	2335	KY
Kentucky Lake	Reservoir	160300	KY
Lake Barkley	Reservoir	57920	KY
Lake Cumberland	Reservoir	50250	KY
Laurel River Lake	Reservoir	5600	KY
Nolin River Lake	Reservoir	5795	KY
Paintsville Lake	Reservoir	1139	KY
Rough River Lake	Reservoir	5100	KY
Taylorsville Lake	Reservoir	3050	KY
Yatesville Lake	Reservoir	2242	KY
Bodcau Reservoir	Reservoir	21000	LA
Bundick Lake	Reservoir	1750	LA
Catahoula Lake	Natural lake	30000	LA
Cross Lake	Reservoir	8575	LA
Cypress-Black Bayou Reservoir	Reservoir	3400	LA
False River	Natural lake	3212	LA
Grand Bayou Reservoir	Reservoir	2600	LA
Lake Bistineau	Reservoir	17000	LA
Lake Claiborne	Reservoir	6400	LA
Lake D'Arbonne	Reservoir	15250	LA
Lake Fausse Pointe	Natural lake	15331	LA
Lake Palourde	Natural lake	10610	LA
Lake Pontchartrain	Natural lake	403200	LA
Nantachie Lake	Reservoir	1580	LA
Toledo Bend Reservoir	Reservoir	185000	LA
Wallace Lake	Reservoir	2300	LA
Ashumet Pond	Natural lake	220	MA
Assawompset Pond	Natural lake	2404	MA
Buffumville Lake	Reservoir	200	MA
East Brimfield Lake	Reservoir	420	MA
Lake Massapoag	Natural lake	353	MA
Lake Quannapowitt	Natural lake	250	MA
Lake Quinsigamond	Natural lake	772	MA
Littleville Lake	Reservoir	275	MA
Long Pond	Natural lake	1721	MA
Onota Lake	Natural lake	617	MA
Quabbin Reservoir	Reservoir	24529	MA
Tully Lake	Reservoir	300	MA
Upper Mystic Lake	Natural lake	178	MA
Webster Lake	Natural lake	1442	MA
Wequaquet Lake	Natural lake	654	MA
Deep Creek Lake	Reservoir	3628	MD
Jennings Randolph Lake	Reservoir	952	MD
Savage River Reservoir	Reservoir	360	MD
St. Mary's Lake		250	MD
Chesuncook Lake	Natural lake	25183	ME
Cobbosseecontee Lake	Natural lake	5543	ME
Cold Stream Pond	Natural lake	3619	ME
Damariscotta Lake	Natural lake	4381	ME
Flagstaff Lake	Natural lake	20300	ME
Grand Lake Matagamon	Natural lake	4165	ME
Great Pond	Natural lake	8239	ME
Lewy Lake	Natural lake	469	ME
Long Lake	Natural lake	4867	ME
Millinocket Lake	Natural lake	8571	ME
Moosehead Lake	Natural lake	75451	ME
Mooselookmeguntic Lake	Natural lake	16300	ME
Norton Pond	Natural lake	112	ME
Pushaw Lake	Natural lake	4680	ME
Rangeley Lake	Natural lake	6302	ME
Sebago Lake	Natural lake	30513	ME
Spednic Lake	Natural lake	17219	ME
Taylor Pond	Natural lake	625	ME
West Grand Lake	Natural lake	14340	ME
Austin Lake	Natural lake	1090	MI
Base Line Lake	Natural lake	254	MI
Big Manistique Lake	Natural lake	10130	MI
Black Lake	Natural lake	10130	MI
Burt Lake	Natural lake	17120	MI
Cass Lake	Natural lake	1280	MI
Cisco Lake	Natural lake	506	MI
Clark Lake	Natural lake	577	MI
Crystal Lake	Natural lake	9854	MI
Devils Lake	Natural lake	1330	MI
Diamond Lake	Natural lake	1078	MI
Eagle Lake	Natural lake	400	MI
Elk Lake	Natural lake	7730	MI
Glen Lake	Natural lake	6286	MI
Greenwood Reservoir	Reservoir	1073	MI
Gull Lake	Natural lake	2030	MI
Gun Lake	Natural lake	2680	MI
Hamlin Lake	Natural lake	4990	MI
Higgins Lake	Natural lake	9900	MI
Houghton Lake	Natural lake	20044	MI
Hubbard Lake	Natural lake	8850	MI
Klinger Lake	Natural lake	830	MI
Lake Charlevoix	Natural lake	17200	MI
Lake Fenton	Natural lake	845	MI
Lake Gogebic	Natural lake	13380	MI
Lake Lansing	Natural lake	1100	MI
Lake Leelanau	Natural lake	5428	MI
Lake Macatawa	Natural lake	1780	MI
Lake Michigamme	Natural lake	4292	MI
Lake St. Clair	Natural lake	275200	MI
Lake St. Helen	Natural lake	2400	MI
Michigamme	Reservoir	7200	MI
Mullett Lake	Natural lake	16630	MI
Muskegon Lake	Natural lake	4150	MI
Otsego Lake	Natural lake	1970	MI
Paw Paw Lake	Natural lake	890	MI
Pentwater Lake	Natural lake	431	MI
Portage Lake	Natural lake	644	MI
Reeds Lake	Natural lake	283	MI
Spring Lake	Natural lake	1091	MI
Torch Lake	Natural lake	18770	MI
Van Etten Lake	Natural lake	1340	MI
Walloon Lake	Natural lake	4270	MI
White Lake	Natural lake	2571	MI
Bald Eagle Lake	Natural lake	1050	MN
Bde Maka Ska	Natural lake	401	MN
Big Sandy Lake	Natural lake	6125	MN
Big Stone Lake	Natural lake	11984	MN
Bowstring Lake	Natural lake	9528	MN
Crane Lake	Natural lake	2921	MN
Detroit Lake	Natural lake	3067	MN
Green Lake	Natural lake	5560	MN
Gull Lake	Natural lake	9418	MN
Gunflint Lake	Natural lake	4009	MN
Lac La Croix	Natural lake	29597	MN
Lac qui Parle	Natural lake	5589	MN
Lake Bemidji	Natural lake	6596	MN
Lake Harriet	Natural lake	341	MN
Lake Ida	Natural lake	4445	MN
Lake Miltona	Natural lake	5731	MN
Lake Minnetonka	Natural lake	14528	MN
Lake Minnewaska	Natural lake	8050	MN
Lake Nokomis	Natural lake	204	MN
Lake Pepin	Natural lake	29248	MN
Lake Traverse	Reservoir	11200	MN
Lake Vermilion	Natural lake	39271	MN
Lake Waconia	Natural lake	3080	MN
Lake Winnibigoshish	Natural lake	56544	MN
Lake of the Woods	Natural lake	725583	MN
Leech Lake	Natural lake	102948	MN
Lower Whitefish Lake	Natural lake	4289	MN
Medicine Lake	Natural lake	902	MN
Mille Lacs Lake	Natural lake	132516	MN
Orwell	Reservoir	832	MN
Otter Tail Lake	Natural lake	13725	MN
Pelican Lake	Natural lake	8253	MN
Pokegama Lake	Natural lake	6612	MN
Saganaga Lake	Natural lake	13832	MN
Upper Red Lake	Natural lake	119294	MN
West Battle Lake	Natural lake	5615	MN
White Bear Lake	Natural lake	2428	MN
Blue Springs Lake	Reservoir	720	MO
Clearwater Lake	Reservoir	1630	MO
Creve Coeur Lake	Natural lake	320	MO
Fellows Lake	Reservoir	872	MO
Harry S. Truman Lake	Reservoir	55600	MO
Lake Jacomo	Reservoir	970	MO
Lake Lotawana	Reservoir	600	MO
Lake Saint Louis	Natural lake	600	MO
Lake Taneycomo	Reservoir	2200	MO
Lake Wappapello	Reservoir	8400	MO
Lake of the Ozarks	Reservoir	54000	MO
Long Branch Lake	Reservoir	2430	MO
Longview Lake	Reservoir	930	MO
Mark Twain Lake	Reservoir	18600	MO
Pomme de Terre Lake	Reservoir	7820	MO
Smithville Lake	Reservoir	7190	MO
Stockton Lake	Reservoir	25000	MO
Table Rock Lake	Reservoir	43100	MO
Aberdeen Lake	Reservoir	4121	MS
Arkabutla Lake	Reservoir	11870	MS
Bay Springs Lake	Reservoir	6700	MS
Columbus Lake	Reservoir	8910	MS
Enid Lake	Reservoir	16130	MS
Grenada Lake	Reservoir	35820	MS
Okatibbee Lake	Reservoir	3800	MS
Pickwick Lake	Reservoir	43100	MS
Ross Barnett Reservoir	Reservoir	33000	MS
Sardis Lake	Reservoir	32500	MS
Wolf Lake	Natural lake	1000	MS
Bighorn Lake	Reservoir	17200	MT
Canyon Ferry Lake	Reservoir	35180	MT
Clark Canyon Reservoir	Reservoir	4935	MT
Ennis Lake	Reservoir	3715	MT
Flathead Lake	Natural lake	126080	MT
Fort Peck Lake	Reservoir	245000	MT
Fresno Reservoir	Reservoir	5760	MT
Georgetown Lake	Reservoir	2818	MT
Gibson Reservoir	Reservoir	1296	MT
Hebgen Lake	Natural lake	12563	MT
Helena Valley Reservoir	Reservoir	518	MT
Hungry Horse Reservoir	Reservoir	23800	MT
Lake Como	Reservoir	896	MT
Lake Koocanusa	Reservoir	46700	MT
Lake McDonald	Natural lake	6823	MT
Lake Sherburne	Reservoir	1368	MT
Nelson	Reservoir	4320	MT
Noxon	Reservoir	7700	MT
Pishkun	Reservoir	1550	MT
Seeley Lake	Natural lake	1030	MT
Tiber	Reservoir	21300	MT
Whitefish Lake	Natural lake	3328	MT
Willow Creek	Reservoir	1530	MT
Apalachia Lake	Reservoir	1070	NC
B. Everett Jordan Lake	Reservoir	13940	NC
Bear Creek Lake	Reservoir	473	NC
Belews Lake	Reservoir	3864	NC
Blewett Falls Lake	Reservoir	2560	NC
Falls Lake	Reservoir	12410	NC
Fontana Lake	Reservoir	10230	NC
Harris Lake	Reservoir	4100	NC
High Rock Lake	Reservoir	15180	NC
Hiwassee Lake	Reservoir	6000	NC
Hyco Lake	Reservoir	3750	NC
Lake Crabtree	Reservoir	520	NC
Lake Gaston	Reservoir	20000	NC
Lake Glenville	Reservoir	1462	NC
Lake Hickory	Reservoir	4223	NC
Lake James	Reservoir	6812	NC
Lake Mattamuskeet	Natural lake	40000	NC
Lake Norman	Reservoir	32510	NC
Lake Rhodhiss	Reservoir	3060	NC
Lake Sutton	Reservoir	1100	NC
Lake Tillery	Reservoir	5000	NC
Lake Townsend	Reservoir	1542	NC
Lake Waccamaw	Natural lake	8938	NC
Lookout Shoals Lake	Reservoir	1305	NC
Mayo Lake	Reservoir	2800	NC
Mountain Island Lake	Reservoir	3281	NC
Nantahala Lake	Reservoir	1605	NC
Oak Hollow Lake	Reservoir	800	NC
Phelps Lake	Natural lake	15700	NC
W. Kerr Scott	Reservoir	1475	NC
Bowman-Haley Reservoir	Reservoir	1740	ND
Devils Lake	Natural lake	160000	ND
Dry Lake	Natural lake	9405	ND
Eastern Stump Lake	Natural lake	17681	ND
Homme Lake	Reservoir	194	ND
Jamestown Reservoir	Reservoir	2095	ND
Lake Ashtabula	Reservoir	5234	ND
Lake Audubon	Reservoir	16612	ND
Lake Darling	Reservoir	11270	ND
Lake Sakakawea	Reservoir	382000	ND
Lake Tschida	Reservoir	3397	ND
Morrison Lake	Natural lake	2014	ND
Patterson Lake	Reservoir	1191	ND
White Earth Lake	Natural lake	143	ND
Box Butte Reservoir	Reservoir	1600	NE
Branched Oak Lake	Reservoir	1800	NE
Calamus Reservoir	Reservoir	5123	NE
Cunningham Lake	Reservoir	390	NE
Davis Creek Reservoir	Reservoir	1140	NE
Ed Zorinsky Lake	Reservoir	255	NE
Enders Reservoir	Reservoir	1707	NE
Harlan County Lake	Reservoir	13250	NE
Harry Strunk Lake	Reservoir	1850	NE
Hugh Butler Lake	Reservoir	1629	NE
Lake McConaughy	Reservoir	30500	NE
Lake Minatare	Reservoir	2158	NE
Merritt Reservoir	Reservoir	2906	NE
Swanson Lake	Reservoir	4974	NE
Wehrspann Lake	Reservoir	246	NE
Winters Creek Lake	Reservoir	379	NE
Bow Lake	Natural lake	1149	NH
Edward MacDowell Lake	Reservoir	102	NH
Everett Lake	Reservoir	130	NH
Great East Lake	Natural lake	1706	NH
Highland Lake	Natural lake	697	NH
Hopkinton Lake	Reservoir	220	NH
Island Pond	Natural lake	179	NH
Lake Massabesic	Natural lake	2560	NH
Lake Sunapee	Natural lake	4136	NH
Lake Winnipesaukee	Natural lake	44586	NH
Lake Winnisquam	Natural lake	4264	NH
Mascoma Lake	Natural lake	1165	NH
Mendums Pond	Natural lake	253	NH
Newfound Lake	Natural lake	4451	NH
Northwood Lake	Natural lake	653	NH
Ossipee Lake	Natural lake	3092	NH
Otter Brook Lake	Reservoir	90	NH
Pawtuckaway Lake	Natural lake	784	NH
Silver Lake	Natural lake	346	NH
Spofford Lake	Natural lake	732	NH
Squam Lake	Natural lake	6791	NH
Surry Mountain Lake	Reservoir	260	NH
Boonton Reservoir	Reservoir	700	NJ
Greenwood Lake	Natural lake	1920	NJ
Highland Lakes	Natural lake	350	NJ
Lake Hopatcong	Natural lake	2685	NJ
Lake Mohawk	Natural lake	800	NJ
Oradell Reservoir	Reservoir	796	NJ
Round Valley Reservoir	Reservoir	2350	NJ
Swimming River Reservoir	Reservoir	557	NJ
Union Lake	Natural lake	898	NJ
Wanaque Reservoir	Reservoir	1971	NJ
Woodcliff Lake Reservoir	Reservoir	152	NJ
Abiquiu Lake	Reservoir	5200	NM
Avalon Reservoir	Reservoir	941	NM
Bluewater Lake	Reservoir	1200	NM
Brantley Lake	Reservoir	3100	NM
Caballo Lake	Reservoir	11532	NM
Cochiti Lake	Reservoir	1200	NM
Conchas Lake	Reservoir	9727	NM
Eagle Nest Lake	Reservoir	2400	NM
El Vado Lake	Reservoir	3200	NM
Elephant Butte Reservoir	Reservoir	35786	NM
Heron Lake	Reservoir	5900	NM
Lake Maloya	Reservoir	120	NM
Lake Sumner	Reservoir	2810	NM
Navajo Reservoir	Reservoir	15600	NM
Santa Rosa Lake	Reservoir	3800	NM
Ute Lake	Reservoir	8200	NM
Lahontan Reservoir	Reservoir	10000	NV
Lake Mead	Reservoir	158500	NV
Lake Mohave	Reservoir	28890	NV
Little Washoe Lake	Natural lake	250	NV
Pyramid Lake	Natural lake	112000	NV
Rye Patch Reservoir	Reservoir	11000	NV
South Fork Reservoir	Reservoir	1640	NV
Topaz Lake	Reservoir	2410	NV
Walker Lake	Natural lake	27000	NV
Weber Reservoir	Reservoir	500	NV
Wild Horse Reservoir	Reservoir	2830	NV
Almond Lake	Reservoir	125	NY
Ashokan Reservoir	Reservoir	8300	NY
Canandaigua Lake	Natural lake	10750	NY
Cannonsville Reservoir	Reservoir	4703	NY
Cayuga Lake	Natural lake	42240	NY
Cazenovia Lake	Natural lake	1164	NY
Chautauqua Lake	Natural lake	13156	NY
Conesus Lake	Natural lake	3420	NY
Cuba Lake	Reservoir	454	NY
Delta Lake	Reservoir	2289	NY
East Sidney Lake	Reservoir	190	NY
Great Sacandaga Lake	Reservoir	24707	NY
Hinckley Reservoir	Reservoir	2800	NY
Honeoye Lake	Natural lake	1772	NY
Keuka Lake	Natural lake	11584	NY
Lake George	Natural lake	28800	NY
Lake Placid	Natural lake	2173	NY
Long Lake	Natural lake	4077	NY
Lower Saranac Lake	Natural lake	2285	NY
Neversink	Reservoir	1523	NY
Oneida Lake	Natural lake	50894	NY
Onondaga Lake	Natural lake	3000	NY
Otsego Lake	Natural lake	4046	NY
Owasco Lake	Natural lake	6665	NY
Pepacton	Reservoir	5763	NY
Rondout	Reservoir	2052	NY
Saratoga Lake	Natural lake	3762	NY
Schoharie	Reservoir	1112	NY
Schroon Lake	Natural lake	4107	NY
Seneca Lake	Natural lake	43343	NY
Skaneateles Lake	Natural lake	8960	NY
Stillwater	Reservoir	6700	NY
Whitney Point Lake	Reservoir	1131	NY
Acton Lake	Reservoir	625	OH
Alum Creek Lake	Reservoir	3200	OH
Atwood Lake	Reservoir	1540	OH
Beach City Lake	Reservoir	420	OH
Berlin Lake	Reservoir	3590	OH
Buckeye Lake	Reservoir	3100	OH
Burr Oak Lake	Reservoir	664	OH
C.J. Brown Reservoir	Reservoir	2120	OH
Caesar Creek Lake	Reservoir	2830	OH
Charles Mill Lake	Reservoir	1350	OH
Chippewa Lake	Natural lake	330	OH
Clear Fork Reservoir	Reservoir	971	OH
Clendening Lake	Reservoir	1800	OH
Cowan Lake	Reservoir	692	OH
Deer Creek Lake	Reservoir	1277	OH
Delaware Lake	Reservoir	1300	OH
Dillon Lake	Reservoir	1376	OH
Grand Lake St Marys	Natural lake	13500	OH
Griggs	Reservoir	387	OH
Hoover	Reservoir	3272	OH
Indian Lake	Natural lake	5104	OH
Kiser Lake	Natural lake	396	OH
Lake Loramie	Reservoir	1655	OH
Lake Milton	Reservoir	1685	OH
Leesville Lake	Reservoir	1000	OH
Mosquito Creek Lake	Reservoir	7850	OH
O'Shaughnessy	Reservoir	845	OH
Paint Creek Lake	Reservoir	1190	OH
Piedmont Lake	Reservoir	2270	OH
Pleasant Hill Lake	Reservoir	850	OH
Rocky Fork Lake	Reservoir	2080	OH
Senecaville Lake	Reservoir	3550	OH
Tappan Lake	Reservoir	2350	OH
Turkeyfoot Lake	Reservoir	318	OH
West Branch	Reservoir	2650	OH
West Fork Mill Creek Lake	Reservoir	183	OH
William H. Harsha Lake	Reservoir	2160	OH
Wills Creek Lake	Reservoir	375	OH
Arcadia Lake	Reservoir	1820	OK
Atoka Reservoir	Reservoir	5477	OK
Birch Lake	Reservoir	1137	OK
Broken Bow Lake	Reservoir	14200	OK
Canton Lake	Reservoir	7910	OK
Copan Lake	Reservoir	4850	OK
Fort Cobb Lake	Reservoir	4000	OK
Fort Gibson Lake	Reservoir	19900	OK
Fort Supply Lake	Reservoir	1820	OK
Foss Reservoir	Reservoir	8800	OK
Grand Lake o' the Cherokees	Reservoir	46500	OK
Great Salt Plains Lake	Reservoir	8690	OK
Heyburn Lake	Reservoir	940	OK
Hugo Lake	Reservoir	13250	OK
Hulah Lake	Reservoir	3570	OK
Kaw Lake	Reservoir	17040	OK
Keystone Lake	Reservoir	23600	OK
Lake Altus-Lugert	Reservoir	6260	OK
Lake Carl Blackwell	Reservoir	3370	OK
Lake Ellsworth	Reservoir	5112	OK
Lake Eucha	Reservoir	2880	OK
Lake Eufaula	Reservoir	102000	OK
Lake Hefner	Reservoir	2500	OK
Lake Hudson	Reservoir	12000	OK
Lake Lawtonka	Reservoir	2324	OK
Lake Murray	Reservoir	5728	OK
Lake Overholser	Reservoir	1500	OK
Lake Stanley Draper	Reservoir	2900	OK
Lake Thunderbird	Reservoir	5377	OK
Lake Wister	Reservoir	6077	OK
Lake of the Arbuckles	Reservoir	2350	OK
McGee Creek	Reservoir	3810	OK
Oologah Lake	Reservoir	29460	OK
Pine Creek Lake	Reservoir	3750	OK
Robert S. Kerr	Reservoir	43000	OK
Sardis Lake	Reservoir	14360	OK
Skiatook Lake	Reservoir	10500	OK
Spavinaw Lake	Reservoir	1637	OK
Tenkiller Ferry Lake	Reservoir	12900	OK
Tom Steed	Reservoir	6400	OK
Waurika Lake	Reservoir	10114	OK
Webbers Falls	Reservoir	11600	OK
Agate Lake	Reservoir	216	OR
Applegate Lake	Reservoir	988	OR
Beulah Reservoir	Reservoir	1900	OR
Blue River Lake	Reservoir	980	OR
Bully Creek Reservoir	Reservoir	911	OR
Clear Lake	Reservoir	557	OR
Columbia Gorge	Reservoir	20600	OR
Cottage Grove Lake	Reservoir	1150	OR
Cougar Reservoir	Reservoir	1280	OR
Crane Prairie Reservoir	Reservoir	3420	OR
Crater Lake	Natural lake	13184	OR
Crescent Lake	Reservoir	4008	OR
Detroit Lake	Reservoir	3500	OR
Dexter Lake	Reservoir	1025	OR
Diamond Lake	Natural lake	3015	OR
Dorena Lake	Reservoir	1840	OR
Emigrant Lake	Reservoir	806	OR
Fall Creek Lake	Reservoir	1800	OR
Fern Ridge	Reservoir	9360	OR
Fish Lake	Reservoir	483	OR
Foster Lake	Reservoir	1220	OR
Fourmile Lake	Reservoir	740	OR
Galesville	Reservoir	640	OR
Gerber	Reservoir	3815	OR
Green Peter Lake	Reservoir	3610	OR
Haystack	Reservoir	233	OR
Henry Hagg Lake	Reservoir	1113	OR
Hills Creek Lake	Reservoir	2735	OR
Howard Prairie Lake	Reservoir	1990	OR
Hyatt	Reservoir	957	OR
Lake Billy Chinook	Reservoir	4000	OR
Lake Celilo	Reservoir	10500	OR
Lake Owyhee	Reservoir	13900	OR
Lake Umatilla	Reservoir	48738	OR
Lemolo Lake	Reservoir	419	OR
Lookout Point Lake	Reservoir	4300	OR
Lost Creek Lake	Reservoir	3430	OR
McKay	Reservoir	1300	OR
Ochoco	Reservoir	1100	OR
Odell Lake	Natural lake	3582	OR
Phillips Lake	Reservoir	2235	OR
Prineville	Reservoir	3000	OR
Thief Valley	Reservoir	685	OR
Unity	Reservoir	943	OR
Upper Klamath Lake	Natural lake	61543	OR
Waldo Lake	Natural lake	6272	OR
Wallowa Lake	Natural lake	1508	OR
Warm Springs	Reservoir	4194	OR
Wickiup	Reservoir	10334	OR
Willow Creek Lake	Reservoir	126	OR
Allegheny Reservoir	Reservoir	12000	PA
Aylesworth Creek Lake	Reservoir	4	PA
Beltzville Lake	Reservoir	949	PA
Blue Marsh Lake	Reservoir	1147	PA
Clarke		7360	PA
Conemaugh River Lake	Reservoir	800	PA
Conneaut Lake	Natural lake	925	PA
Cowanesque Lake	Reservoir	1085	PA
Crooked Creek Lake	Reservoir	350	PA
Curwensville Lake	Reservoir	790	PA
East Branch Clarion River Lake	Reservoir	1160	PA
Foster Joseph Sayers Lake	Reservoir	1730	PA
Francis E. Walter Reservoir	Reservoir	480	PA
George B. Stevenson Reservoir	Reservoir	145	PA
Glendale Lake	Reservoir	1635	PA
Hammond Lake	Reservoir	680	PA
Harveys Lake	Natural lake	658	PA
Kettle Creek Lake	Reservoir	160	PA
Lake Arthur	Natural lake	3225	PA
Lake Naomi	Natural lake	277	PA
Lake Nockamixon	Reservoir	1450	PA
Lake Wallenpaupack	Reservoir	5700	PA
Loyalhanna Lake	Reservoir	400	PA
Mahoning Creek Lake	Reservoir	280	PA
Marsh Creek		535	PA
Prompton Lake	Reservoir	290	PA
Pymatuning	Reservoir	17088	PA
Raystown Lake	Reservoir	8300	PA
Shenango River Lake	Reservoir	3560	PA
Stillwater Lake	Reservoir	83	PA
Struble		386	PA
Tioga Lake	Reservoir	498	PA
Tionesta Lake	Reservoir	480	PA
Woodcock Creek Lake	Reservoir	333	PA
Youghiogheny River Lake	Reservoir	2840	PA
Lago Adjuntas	Reservoir	6	PR
Lago Blanco	Reservoir	127	PR
Lago Caonillas	Reservoir	700	PR
Lago Carite	Reservoir	294	PR
Lago Cerrillos	Reservoir	525	PR
Lago Cidra	Reservoir	262	PR
Lago Coamo	Reservoir	42	PR
Lago Daguey	Reservoir	3	PR
Lago Dos Bocas	Reservoir	415	PR
Lago El Guineo	Reservoir	47	PR
Lago Fajardo	Reservoir	75	PR
Lago Garzas	Reservoir	96	PR
Lago Guajataca	Reservoir	845	PR
Lago Guayabal	Reservoir	336	PR
Lago Guayo	Reservoir	285	PR
Lago La Plata	Reservoir	742	PR
Lago Loco	Reservoir	72	PR
Lago Loíza (Carraízo)	Reservoir	1042	PR
Lago Lucchetti	Reservoir	247	PR
Lago Melania	Reservoir	39	PR
Lago Patillas	Reservoir	297	PR
Lago Portugués	Reservoir	71	PR
Lago Regulador de Isabela	Reservoir	13	PR
Lago Toa Vaca	Reservoir	796	PR
Lago Vivi	Reservoir	2	PR
Lago de Matrullas	Reservoir	77	PR
Worden Pond	Natural lake	1043	RI
Fishing Creek Reservoir	Reservoir	3431	SC
Lake Blalock	Reservoir	1105	SC
Lake Greenwood	Reservoir	11400	SC
Lake Hartwell	Reservoir	56000	SC
Lake Jocassee	Reservoir	7565	SC
Lake Keowee	Reservoir	18500	SC
Lake Marion	Reservoir	110000	SC
Lake Moultrie	Reservoir	60400	SC
Lake Murray	Reservoir	50000	SC
Lake Robinson	Reservoir	2250	SC
Lake Russell	Reservoir	26650	SC
Lake Wateree	Reservoir	13025	SC
Lake William C. Bowen	Reservoir	1534	SC
Lake Wylie	Reservoir	13443	SC
Monticello Reservoir	Reservoir	6700	SC
Parr Shoals	Reservoir	4400	SC
Angostura Reservoir	Reservoir	4407	SD
Belle Fourche Reservoir	Reservoir	8063	SD
Deerfield Reservoir	Reservoir	414	SD
Lake Francis Case	Reservoir	102000	SD
Lake Kampeska	Natural lake	5250	SD
Lake Oahe	Reservoir	370000	SD
Lake Poinsett	Natural lake	7903	SD
Lake Sharpe	Reservoir	56884	SD
Lewis and Clark Lake	Reservoir	31400	SD
Pactola Reservoir	Reservoir	1232	SD
Shadehill Reservoir	Reservoir	5000	SD
Boone Lake	Reservoir	4400	TN
Center Hill Lake	Reservoir	18220	TN
Cheatham Lake	Reservoir	7450	TN
Cherokee Lake	Reservoir	28780	TN
Chickamauga Lake	Reservoir	36240	TN
Cordell Hull Lake	Reservoir	11960	TN
Dale Hollow Lake	Reservoir	27700	TN
Douglas Lake	Reservoir	28420	TN
Fort Loudoun Lake	Reservoir	14600	TN
Fort Patrick Henry Lake	Reservoir	872	TN
Great Falls Lake	Reservoir	1830	TN
Melton Hill Lake	Reservoir	5690	TN
Nickajack Lake	Reservoir	10370	TN
Normandy Lake	Reservoir	3230	TN
Norris Lake	Reservoir	33840	TN
Old Hickory Lake	Reservoir	22500	TN
Parksville Lake	Reservoir	1930	TN
Percy Priest Lake	Reservoir	14200	TN
Reelfoot Lake	Natural lake	15500	TN
South Holston Lake	Reservoir	7580	TN
Tellico Lake	Reservoir	15560	TN
Tims Ford Lake	Reservoir	10700	TN
Watauga Lake	Reservoir	6430	TN
Watts Bar Lake	Reservoir	39090	TN
Woods	Reservoir	3660	TN
Amistad Reservoir	Reservoir	64900	TX
Aquilla Lake	Reservoir	3043	TX
B.A. Steinhagen Lake	Reservoir	10235	TX
Bardwell Lake	Reservoir	3292	TX
Belton Lake	Reservoir	12300	TX
Benbrook Lake	Reservoir	3635	TX
Bois d'Arc Lake	Reservoir	16526	TX
Caddo Lake	Reservoir	26800	TX
Canyon Lake	Reservoir	8200	TX
Cedar Creek Reservoir	Reservoir	34000	TX
Champion Creek Reservoir	Reservoir	1577	TX
Choke Canyon Reservoir	Reservoir	25670	TX
Clear Lake	Natural lake	2000	TX
Coleto Creek Reservoir	Reservoir	3100	TX
Cooper Lake	Reservoir	17009	TX
Diversion Lake	Reservoir	3397	TX
E.V. Spence	Reservoir	14640	TX
Eagle Mountain Lake	Reservoir	9246	TX
Falcon International	Reservoir	87400	TX
Fort Phantom Hill	Reservoir	4246	TX
Granger Lake	Reservoir	4400	TX
Grapevine Lake	Reservoir	7280	TX
Greenbelt Lake	Reservoir	1990	TX
Hords Creek Lake	Reservoir	510	TX
Houston County Lake	Reservoir	1330	TX
Hubbard Creek	Reservoir	15687	TX
Inks Lake	Reservoir	831	TX
Joe Pool Lake	Reservoir	6680	TX
Kirby Lake	Reservoir	740	TX
Lake Abilene	Reservoir	595	TX
Lake Alan Henry	Reservoir	2880	TX
Lake Amon G. Carter	Reservoir	1848	TX
Lake Arlington	Reservoir	1939	TX
Lake Arrowhead	Reservoir	16200	TX
Lake Athens	Reservoir	1799	TX
Lake Austin	Reservoir	1599	TX
Lake Bob Sandlin	Reservoir	8888	TX
Lake Bonham	Reservoir	1020	TX
Lake Bridgeport	Reservoir	11318	TX
Lake Brownwood	Reservoir	7300	TX
Lake Bryan	Reservoir	829	TX
Lake Buchanan	Reservoir	22333	TX
Lake Cherokee	Reservoir	3464	TX
Lake Cisco	Reservoir	1050	TX
Lake Coleman	Reservoir	2000	TX
Lake Colorado City	Reservoir	1618	TX
Lake Conroe	Reservoir	21000	TX
Lake Corpus Christi	Reservoir	18256	TX
Lake Crook	Reservoir	1060	TX
Lake Cypress Springs	Reservoir	3252	TX
Lake Eastland	Reservoir	293	TX
Lake Fork	Reservoir	26889	TX
Lake Georgetown	Reservoir	1307	TX
Lake Graham	Reservoir	2444	TX
Lake Granbury	Reservoir	8282	TX
Lake Halbert	Reservoir	603	TX
Lake Houston	Reservoir	11282	TX
Lake J. B. Thomas	Reservoir	7282	TX
Lake Jacksonville	Reservoir	1320	TX
Lake Kemp	Reservoir	15357	TX
Lake Kickapoo	Reservoir	6028	TX
Lake Leon	Reservoir	1756	TX
Lake Limestone	Reservoir	12486	TX
Lake Livingston	Reservoir	83000	TX
Lake Lyndon B. Johnson	Reservoir	6399	TX
Lake Mackenzie	Reservoir	896	TX
Lake Marble Falls	Reservoir	611	TX
Lake Meredith	Reservoir	16411	TX
Lake Mexia	Reservoir	1200	TX
Lake Mineral Wells	Reservoir	474	TX
Lake Nacogdoches	Reservoir	2212	TX
Lake Nasworthy	Reservoir	1380	TX
Lake Nocona	Reservoir	1362	TX
Lake O' the Pines	Reservoir	18680	TX
Lake Palestine	Reservoir	23112	TX
Lake Palo Pinto	Reservoir	2399	TX
Lake Pat Cleburne	Reservoir	1558	TX
Lake Ray Hubbard	Reservoir	20947	TX
Lake Ray Roberts	Reservoir	29350	TX
Lake Stamford	Reservoir	5124	TX
Lake Striker	Reservoir	1954	TX
Lake Sulphur Springs	Reservoir	1340	TX
Lake Tawakoni	Reservoir	36700	TX
Lake Texana	Reservoir	10119	TX
Lake Texoma	Reservoir	89000	TX
Lake Travis	Reservoir	18930	TX
Lake Tyler	Reservoir	4714	TX
Lake Waco	Reservoir	8190	TX
Lake Waxahachie	Reservoir	657	TX
Lake Weatherford	Reservoir	1112	TX
Lake Whitney	Reservoir	23500	TX
Lake Worth	Reservoir	3458	TX
Lavon Lake	Reservoir	20622	TX
Lewisville Lake	Reservoir	27175	TX
Lost Creek	Reservoir	413	TX
Martin Lake	Reservoir	4981	TX
Medina Lake	Reservoir	6066	TX
Millers Creek	Reservoir	2212	TX
Monticello	Reservoir	2001	TX
Moss Lake	Reservoir	1140	TX
Mountain Creek Lake	Reservoir	2710	TX
Murvaul Lake	Reservoir	3438	TX
Navarro Mills Lake	Reservoir	5070	TX
New Terrell City Lake	Reservoir	849	TX
O.C. Fisher Lake	Reservoir	5440	TX
O.H. Ivie	Reservoir	19149	TX
Oak Creek	Reservoir	2375	TX
Palo Duro	Reservoir	2407	TX
Pat Mayse Lake	Reservoir	5638	TX
Possum Kingdom Lake	Reservoir	17914	TX
Proctor Lake	Reservoir	4610	TX
Red Bluff	Reservoir	7495	TX
Richland-Chambers	Reservoir	42979	TX
Sam Rayburn	Reservoir	114500	TX
Somerville Lake	Reservoir	11460	TX
Stillhouse Hollow Lake	Reservoir	6430	TX
Twin Buttes	Reservoir	9082	TX
White River Lake	Reservoir	1418	TX
White Rock Lake	Reservoir	995	TX
Wright Patman Lake	Reservoir	20300	TX
Bear Lake	Natural lake	70000	UT
Causey Reservoir	Reservoir	136	UT
Currant Creek Reservoir	Reservoir	300	UT
Deer Creek Reservoir	Reservoir	2965	UT
East Canyon Reservoir	Reservoir	680	UT
Echo Reservoir	Reservoir	1394	UT
Fish Lake	Natural lake	2600	UT
Flaming Gorge Reservoir	Reservoir	42020	UT
Great Salt Lake	Natural lake	950000	UT
Huntington North Reservoir	Reservoir	242	UT
Hyrum Reservoir	Reservoir	480	UT
Joes Valley Reservoir	Reservoir	1170	UT
Jordanelle Reservoir	Reservoir	3068	UT
Lost Creek Reservoir	Reservoir	365	UT
Moon Lake	Reservoir	770	UT
Newton	Reservoir	350	UT
Panguitch Lake	Natural lake	1248	UT
Pineview	Reservoir	2874	UT
Red Fleet	Reservoir	750	UT
Rockport	Reservoir	1080	UT
Sand Hollow	Reservoir	1322	UT
Scofield	Reservoir	2815	UT
Starvation	Reservoir	3300	UT
Stateline	Reservoir	304	UT
Steinaker	Reservoir	820	UT
Strawberry	Reservoir	17164	UT
Upper Stillwater	Reservoir	329	UT
Utah Lake	Natural lake	96000	UT
Willard Bay	Reservoir	9900	UT
Anna		13000	VA
Claytor Lake	Reservoir	4472	VA
John H. Kerr Reservoir	Reservoir	50000	VA
John W. Flannagan Reservoir	Reservoir	1143	VA
Lake Moomaw	Reservoir	2530	VA
Lake of the Woods		500	VA
Leesville Lake	Reservoir	3270	VA
Little River Reservoir	Reservoir	435	VA
Philpott Lake	Reservoir	2880	VA
Smith Mountain Lake	Reservoir	20600	VA
Swift Creek		1700	VA
Harriman Reservoir	Reservoir	2184	VT
Lake Bomoseen	Natural lake	2400	VT
Lake Champlain	Natural lake	290000	VT
Lake Dunmore	Natural lake	985	VT
Lake Memphremagog	Natural lake	26880	VT
North Hartland Lake	Reservoir	215	VT
North Springfield Lake	Reservoir	100	VT
Townshend Lake	Reservoir	95	VT
Baker Lake	Reservoir	4800	WA
Banks Lake	Reservoir	26886	WA
Bennington Lake	Reservoir	52	WA
Billy Clapp Lake	Reservoir	974	WA
Bumping Lake	Reservoir	1354	WA
Cle Elum Lake	Reservoir	4566	WA
Conconully Reservoir	Reservoir	383	WA
Diablo Lake	Reservoir	804	WA
Kachess Lake	Reservoir	4540	WA
Keechelus Lake	Reservoir	2560	WA
Lake Chelan	Natural lake	32500	WA
Lake Crescent	Natural lake	5127	WA
Lake Cushman	Reservoir	4010	WA
Lake Entiat	Reservoir	9810	WA
Lake Herbert G. West	Reservoir	6590	WA
Lake Lenore	Natural lake	1406	WA
Lake Merwin	Reservoir	3835	WA
Lake Ozette	Natural lake	7787	WA
Lake Pateros	Reservoir	9740	WA
Lake Quinault	Natural lake	3730	WA
Lake Roosevelt	Reservoir	79000	WA
Lake Sacajawea	Reservoir	8400	WA
Lake Sammamish	Natural lake	4897	WA
Lake Shannon	Reservoir	2140	WA
Lake Tapps	Reservoir	2700	WA
Lake Wallula	Reservoir	38800	WA
Lake Washington	Natural lake	21600	WA
Lake Wenatchee	Natural lake	2480	WA
Lake Whatcom	Natural lake	5000	WA
Lower Granite Lake	Reservoir	8900	WA
Moses Lake	Natural lake	6500	WA
Osoyoos Lake	Natural lake	5729	WA
Potholes	Reservoir	27800	WA
Priest Rapids Lake	Reservoir	7580	WA
Riffe Lake	Reservoir	10737	WA
Rimrock Lake	Reservoir	2546	WA
Ross Lake	Reservoir	11700	WA
Rufus Woods Lake	Reservoir	8000	WA
Scooteney	Reservoir	711	WA
Soap Lake	Natural lake	1280	WA
Spirit Lake	Natural lake	2200	WA
Swift	Reservoir	4680	WA
Vancouver Lake	Natural lake	2287	WA
Wanapum Lake	Reservoir	14680	WA
Wynoochee Lake	Reservoir	1003	WA
Yale Lake	Reservoir	3600	WA
Anvil Lake	Natural lake	377	WI
Big Cedar Lake	Natural lake	937	WI
Big Eau Pleine Reservoir	Reservoir	6677	WI
Browns Lake	Natural lake	397	WI
Castle Rock Lake	Reservoir	13955	WI
Delavan Lake	Natural lake	1906	WI
Devil's Lake	Natural lake	374	WI
Green Lake	Natural lake	7346	WI
Lac La Belle	Natural lake	1154	WI
Lac Vieux Desert	Natural lake	4017	WI
Lake Beulah	Natural lake	812	WI
Lake Elizabeth	Natural lake	725	WI
Lake Geneva	Natural lake	5401	WI
Lake Kegonsa	Natural lake	3200	WI
Lake Koshkonong	Natural lake	10460	WI
Lake Mendota	Natural lake	9842	WI
Lake Minocqua	Natural lake	1339	WI
Lake Monona	Natural lake	3359	WI
Lake Onalaska	Natural lake	7688	WI
Lake Poygan	Natural lake	14024	WI
Lake Waubesa	Natural lake	2074	WI
Lake Winnebago	Natural lake	131939	WI
Lake Wissota	Reservoir	6148	WI
Lauderdale Lakes	Natural lake	807	WI
Nagawicka Lake	Natural lake	981	WI
North Lake	Natural lake	440	WI
Oconomowoc Lake	Natural lake	818	WI
Okauchee Lake	Natural lake	1210	WI
Petenwell Lake	Natural lake	23173	WI
Pewaukee Lake	Natural lake	2437	WI
Pine Lake	Natural lake	711	WI
Pleasant Lake	Natural lake	120	WI
Powers Lake	Natural lake	451	WI
Puckaway Lake	Natural lake	5013	WI
Shawano Lake	Natural lake	6178	WI
Beech Fork Lake	Reservoir	720	WV
Bluestone Lake	Reservoir	2040	WV
Burnsville Lake	Reservoir	968	WV
Cheat Lake	Reservoir	1730	WV
East Lynn Lake	Reservoir	1005	WV
R.D. Bailey Lake	Reservoir	630	WV
Stonewall Jackson Lake	Reservoir	2650	WV
Summersville Lake	Reservoir	2700	WV
Sutton Lake	Reservoir	1520	WV
Tygart Lake	Reservoir	1750	WV
Alcova Reservoir	Reservoir	2470	WY
Big Sandy Reservoir	Reservoir	2919	WY
Boysen Reservoir	Reservoir	19560	WY
Buffalo Bill Reservoir	Reservoir	8150	WY
Bull Lake Reservoir	Reservoir	2942	WY
Eden Reservoir	Reservoir	1100	WY
Fontenelle Reservoir	Reservoir	8058	WY
Fremont Lake	Natural lake	5050	WY
Glendo Reservoir	Reservoir	12000	WY
Gray Reef Reservoir	Reservoir	182	WY
Guernsey Reservoir	Reservoir	2400	WY
Jackson Lake	Natural lake	25540	WY
Keyhole Reservoir	Reservoir	13700	WY
Meeks Cabin Reservoir	Reservoir	473	WY
Ocean Lake	Reservoir	6428	WY
Pathfinder	Reservoir	22014	WY
Pilot Butte	Reservoir	900	WY
Seminoe	Reservoir	20291	WY
Yellowstone Lake	Natural lake	87040	WY`;

const lines = raw.trim().split('\n');
console.log('Total raw lines:', lines.length);

const parsed = lines.map(line => {
  const parts = line.split('\t');
  return {
    name: parts[0].trim(),
    type: parts[1] ? parts[1].trim() : 'Reservoir',
    acres: parseInt((parts[2] || '0').replace(/,/g, ''), 10) || 1000,
    stateCode: parts[3] ? parts[3].trim() : 'US'
  };
});

console.log('Parsed count:', parsed.length);
fs.writeFileSync('parsed_lakes.json', JSON.stringify(parsed, null, 2));
