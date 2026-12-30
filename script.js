const DB = [
    { city: 'Tehran', country: 'Iran', zone: 'Asia/Tehran', flag: '🇮🇷' },
    { city: 'Kabul', country: 'Afghanistan', zone: 'Asia/Kabul', flag: '🇦🇫' },
    { city: 'Tirana', country: 'Albania', zone: 'Europe/Tirane', flag: '🇦🇱' },
    { city: 'Algiers', country: 'Algeria', zone: 'Africa/Algiers', flag: '🇩🇿' },
    { city: 'Andorra la Vella', country: 'Andorra', zone: 'Europe/Andorra', flag: '🇦🇩' },
    { city: 'Luanda', country: 'Angola', zone: 'Africa/Luanda', flag: '🇦🇴' },
    { city: 'St. John\'s', country: 'Antigua & Barbuda', zone: 'America/Antigua', flag: '🇦🇬' },
    { city: 'Buenos Aires', country: 'Argentina', zone: 'America/Argentina/Buenos_Aires', flag: '🇦🇷' },
    { city: 'Yerevan', country: 'Armenia', zone: 'Asia/Yerevan', flag: '🇦🇲' },
    { city: 'Canberra', country: 'Australia', zone: 'Australia/Sydney', flag: '🇦🇺' },
    { city: 'Vienna', country: 'Austria', zone: 'Europe/Vienna', flag: '🇦🇹' },
    { city: 'Baku', country: 'Azerbaijan', zone: 'Asia/Baku', flag: '🇦🇿' },
    { city: 'Nassau', country: 'Bahamas', zone: 'America/Nassau', flag: '🇧🇸' },
    { city: 'Manama', country: 'Bahrain', zone: 'Asia/Bahrain', flag: '🇧🇭' },
    { city: 'Dhaka', country: 'Bangladesh', zone: 'Asia/Dhaka', flag: '🇧🇩' },
    { city: 'Bridgetown', country: 'Barbados', zone: 'America/Barbados', flag: '🇧🇧' },
    { city: 'Minsk', country: 'Belarus', zone: 'Europe/Minsk', flag: '🇧🇾' },
    { city: 'Brussels', country: 'Belgium', zone: 'Europe/Brussels', flag: '🇧🇪' },
    { city: 'Belmopan', country: 'Belize', zone: 'America/Belize', flag: '🇧🇿' },
    { city: 'Porto-Novo', country: 'Benin', zone: 'Africa/Porto-Novo', flag: '🇧🇯' },
    { city: 'Thimphu', country: 'Bhutan', zone: 'Asia/Thimphu', flag: '🇧🇹' },
    { city: 'La Paz', country: 'Bolivia', zone: 'America/La_Paz', flag: '🇧🇴' },
    { city: 'Sarajevo', country: 'Bosnia', zone: 'Europe/Sarajevo', flag: '🇧🇦' },
    { city: 'Gaborone', country: 'Botswana', zone: 'Africa/Gaborone', flag: '🇧🇼' },
    { city: 'Brasilia', country: 'Brazil', zone: 'America/Sao_Paulo', flag: '🇧🇷' },
    { city: 'Bandar Seri Begawan', country: 'Brunei', zone: 'Asia/Brunei', flag: '🇧🇳' },
    { city: 'Sofia', country: 'Bulgaria', zone: 'Europe/Sofia', flag: '🇧🇬' },
    { city: 'Ouagadougou', country: 'Burkina Faso', zone: 'Africa/Ouagadougou', flag: '🇧🇫' },
    { city: 'Gitega', country: 'Burundi', zone: 'Africa/Bujumbura', flag: '🇧🇮' },
    { city: 'Praia', country: 'Cabo Verde', zone: 'Atlantic/Cape_Verde', flag: '🇨🇻' },
    { city: 'Phnom Penh', country: 'Cambodia', zone: 'Asia/Phnom_Penh', flag: '🇰🇭' },
    { city: 'Yaounde', country: 'Cameroon', zone: 'Africa/Douala', flag: '🇨🇲' },
    { city: 'Ottawa', country: 'Canada', zone: 'America/Toronto', flag: '🇨🇦' },
    { city: 'Bangui', country: 'CAR', zone: 'Africa/Bangui', flag: '🇨🇫' },
    { city: 'N\'Djamena', country: 'Chad', zone: 'Africa/Ndjamena', flag: '🇹🇩' },
    { city: 'Santiago', country: 'Chile', zone: 'America/Santiago', flag: '🇨🇱' },
    { city: 'Beijing', country: 'China', zone: 'Asia/Shanghai', flag: '🇨🇳' },
    { city: 'Bogota', country: 'Colombia', zone: 'America/Bogota', flag: '🇨🇴' },
    { city: 'Moroni', country: 'Comoros', zone: 'Indian/Comoro', flag: '🇰🇲' },
    { city: 'Brazzaville', country: 'Republic of Congo', zone: 'Africa/Brazzaville', flag: '🇨🇬' },
    { city: 'San Jose', country: 'Costa Rica', zone: 'America/Costa_Rica', flag: '🇨🇷' },
    { city: 'Zagreb', country: 'Croatia', zone: 'Europe/Zagreb', flag: '🇭🇷' },
    { city: 'Havana', country: 'Cuba', zone: 'America/Havana', flag: '🇨🇺' },
    { city: 'Nicosia', country: 'Cyprus', zone: 'Asia/Nicosia', flag: '🇨🇾' },
    { city: 'Prague', country: 'Czechia', zone: 'Europe/Prague', flag: '🇨🇿' },
    { city: 'Copenhagen', country: 'Denmark', zone: 'Europe/Copenhagen', flag: '🇩🇰' },
    { city: 'Djibouti', country: 'Djibouti', zone: 'Africa/Djibouti', flag: '🇩🇯' },
    { city: 'Roseau', country: 'Dominica', zone: 'America/Dominica', flag: '🇩🇲' },
    { city: 'Santo Domingo', country: 'Dominican Rep', zone: 'America/Santo_Domingo', flag: '🇩🇴' },
    { city: 'Kinshasa', country: 'DR Congo', zone: 'Africa/Kinshasa', flag: '🇨🇩' },
    { city: 'Dili', country: 'East Timor', zone: 'Asia/Dili', flag: '🇹🇱' },
    { city: 'Quito', country: 'Ecuador', zone: 'America/Guayaquil', flag: '🇪🇨' },
    { city: 'Cairo', country: 'Egypt', zone: 'Africa/Cairo', flag: '🇪🇬' },
    { city: 'San Salvador', country: 'El Salvador', zone: 'America/El_Salvador', flag: '🇸🇻' },
    { city: 'Malabo', country: 'Equatorial Guinea', zone: 'Africa/Malabo', flag: '🇬🇶' },
    { city: 'Asmara', country: 'Eritrea', zone: 'Africa/Asmara', flag: '🇪🇷' },
    { city: 'Tallinn', country: 'Estonia', zone: 'Europe/Tallinn', flag: '🇪🇪' },
    { city: 'Mbabane', country: 'Eswatini', zone: 'Africa/Mbabane', flag: '🇸🇿' },
    { city: 'Addis Ababa', country: 'Ethiopia', zone: 'Africa/Addis_Ababa', flag: '🇪🇹' },
    { city: 'Suva', country: 'Fiji', zone: 'Pacific/Fiji', flag: '🇫🇯' },
    { city: 'Helsinki', country: 'Finland', zone: 'Europe/Helsinki', flag: '🇫🇮' },
    { city: 'Paris', country: 'France', zone: 'Europe/Paris', flag: '🇫🇷' },
    { city: 'Libreville', country: 'Gabon', zone: 'Africa/Libreville', flag: '🇬🇦' },
    { city: 'Banjul', country: 'Gambia', zone: 'Africa/Banjul', flag: '🇬🇲' },
    { city: 'Tbilisi', country: 'Georgia', zone: 'Asia/Tbilisi', flag: '🇬🇪' },
    { city: 'Berlin', country: 'Germany', zone: 'Europe/Berlin', flag: '🇩🇪' },
    { city: 'Accra', country: 'Ghana', zone: 'Africa/Accra', flag: '🇬🇭' },
    { city: 'Athens', country: 'Greece', zone: 'Europe/Athens', flag: '🇬🇷' },
    { city: 'St. George\'s', country: 'Grenada', zone: 'America/Grenada', flag: '🇬🇩' },
    { city: 'Guatemala City', country: 'Guatemala', zone: 'America/Guatemala', flag: '🇬🇹' },
    { city: 'Conakry', country: 'Guinea', zone: 'Africa/Conakry', flag: '🇬🇳' },
    { city: 'Bissau', country: 'Guinea-Bissau', zone: 'Africa/Bissau', flag: '🇬🇼' },
    { city: 'Georgetown', country: 'Guyana', zone: 'America/Guyana', flag: '🇬🇾' },
    { city: 'Port-au-Prince', country: 'Haiti', zone: 'America/Port-au-Prince', flag: '🇭🇹' },
    { city: 'Tegucigalpa', country: 'Honduras', zone: 'America/Tegucigalpa', flag: '🇭🇳' },
    { city: 'Budapest', country: 'Hungary', zone: 'Europe/Budapest', flag: '🇭🇺' },
    { city: 'Reykjavik', country: 'Iceland', zone: 'Atlantic/Reykjavik', flag: '🇮🇸' },
    { city: 'New Delhi', country: 'India', zone: 'Asia/Kolkata', flag: '🇮🇳' },
    { city: 'Jakarta', country: 'Indonesia', zone: 'Asia/Jakarta', flag: '🇮🇩' },
    { city: 'Baghdad', country: 'Iraq', zone: 'Asia/Baghdad', flag: '🇮🇶' },
    { city: 'Dublin', country: 'Ireland', zone: 'Europe/Dublin', flag: '🇮🇪' },
    { city: 'Jerusalem', country: 'Israel', zone: 'Asia/Jerusalem', flag: '🇮🇱' },
    { city: 'Rome', country: 'Italy', zone: 'Europe/Rome', flag: '🇮🇹' },
    { city: 'Yamoussoukro', country: 'Ivory Coast', zone: 'Africa/Abidjan', flag: '🇨🇮' },
    { city: 'Kingston', country: 'Jamaica', zone: 'America/Jamaica', flag: '🇯🇲' },
    { city: 'Tokyo', country: 'Japan', zone: 'Asia/Tokyo', flag: '🇯🇵' },
    { city: 'Amman', country: 'Jordan', zone: 'Asia/Amman', flag: '🇯🇴' },
    { city: 'Astana', country: 'Kazakhstan', zone: 'Asia/Almaty', flag: '🇰🇿' },
    { city: 'Nairobi', country: 'Kenya', zone: 'Africa/Nairobi', flag: '🇰🇪' },
    { city: 'Tarawa', country: 'Kiribati', zone: 'Pacific/Tarawa', flag: '🇰🇮' },
    { city: 'Pristina', country: 'Kosovo', zone: 'Europe/Belgrade', flag: '🇽🇰' },
    { city: 'Kuwait City', country: 'Kuwait', zone: 'Asia/Kuwait', flag: '🇰🇼' },
    { city: 'Bishkek', country: 'Kyrgyzstan', zone: 'Asia/Bishkek', flag: '🇰🇬' },
    { city: 'Vientiane', country: 'Laos', zone: 'Asia/Vientiane', flag: '🇱🇦' },
    { city: 'Riga', country: 'Latvia', zone: 'Europe/Riga', flag: '🇱🇻' },
    { city: 'Beirut', country: 'Lebanon', zone: 'Asia/Beirut', flag: '🇱🇧' },
    { city: 'Maseru', country: 'Lesotho', zone: 'Africa/Maseru', flag: '🇱🇸' },
    { city: 'Monrovia', country: 'Liberia', zone: 'Africa/Monrovia', flag: '🇱🇷' },
    { city: 'Tripoli', country: 'Libya', zone: 'Africa/Tripoli', flag: '🇱🇾' },
    { city: 'Vaduz', country: 'Liechtenstein', zone: 'Europe/Vaduz', flag: '🇱🇮' },
    { city: 'Vilnius', country: 'Lithuania', zone: 'Europe/Vilnius', flag: '🇱🇹' },
    { city: 'Luxembourg', country: 'Luxembourg', zone: 'Europe/Luxembourg', flag: '🇱🇺' },
    { city: 'Antananarivo', country: 'Madagascar', zone: 'Indian/Antananarivo', flag: '🇲🇬' },
    { city: 'Lilongwe', country: 'Malawi', zone: 'Africa/Blantyre', flag: '🇲🇼' },
    { city: 'Kuala Lumpur', country: 'Malaysia', zone: 'Asia/Kuala_Lumpur', flag: '🇲🇾' },
    { city: 'Male', country: 'Maldives', zone: 'Indian/Maldives', flag: '🇲🇻' },
    { city: 'Bamako', country: 'Mali', zone: 'Africa/Bamako', flag: '🇲🇱' },
    { city: 'Valletta', country: 'Malta', zone: 'Europe/Malta', flag: '🇲🇹' },
    { city: 'Majuro', country: 'Marshall Islands', zone: 'Pacific/Majuro', flag: '🇲🇭' },
    { city: 'Nouakchott', country: 'Mauritania', zone: 'Africa/Nouakchott', flag: '🇲🇷' },
    { city: 'Port Louis', country: 'Mauritius', zone: 'Indian/Mauritius', flag: '🇲🇺' },
    { city: 'Mexico City', country: 'Mexico', zone: 'America/Mexico_City', flag: '🇲🇽' },
    { city: 'Palikir', country: 'Micronesia', zone: 'Pacific/Pohnpei', flag: '🇫🇲' },
    { city: 'Chisinau', country: 'Moldova', zone: 'Europe/Chisinau', flag: '🇲🇩' },
    { city: 'Monaco', country: 'Monaco', zone: 'Europe/Monaco', flag: '🇲🇨' },
    { city: 'Ulaanbaatar', country: 'Mongolia', zone: 'Asia/Ulaanbaatar', flag: '🇲🇳' },
    { city: 'Podgorica', country: 'Montenegro', zone: 'Europe/Podgorica', flag: '🇲🇪' },
    { city: 'Rabat', country: 'Morocco', zone: 'Africa/Casablanca', flag: '🇲🇦' },
    { city: 'Maputo', country: 'Mozambique', zone: 'Africa/Maputo', flag: '🇲🇿' },
    { city: 'Naypyidaw', country: 'Myanmar', zone: 'Asia/Yangon', flag: '🇲🇲' },
    { city: 'Windhoek', country: 'Namibia', zone: 'Africa/Windhoek', flag: '🇳🇦' },
    { city: 'Yaren', country: 'Nauru', zone: 'Pacific/Nauru', flag: '🇳🇷' },
    { city: 'Kathmandu', country: 'Nepal', zone: 'Asia/Kathmandu', flag: '🇳🇵' },
    { city: 'Amsterdam', country: 'Netherlands', zone: 'Europe/Amsterdam', flag: '🇳🇱' },
    { city: 'Wellington', country: 'New Zealand', zone: 'Pacific/Auckland', flag: '🇳🇿' },
    { city: 'Managua', country: 'Nicaragua', zone: 'America/Managua', flag: '🇳🇮' },
    { city: 'Niamey', country: 'Niger', zone: 'Africa/Niamey', flag: '🇳🇪' },
    { city: 'Abuja', country: 'Nigeria', zone: 'Africa/Lagos', flag: '🇳🇳' },
    { city: 'Pyongyang', country: 'North Korea', zone: 'Asia/Pyongyang', flag: '🇰🇵' },
    { city: 'Skopje', country: 'North Macedonia', zone: 'Europe/Skopje', flag: '🇲🇰' },
    { city: 'Oslo', country: 'Norway', zone: 'Europe/Oslo', flag: '🇳🇴' },
    { city: 'Muscat', country: 'Oman', zone: 'Asia/Muscat', flag: '🇴🇲' },
    { city: 'Islamabad', country: 'Pakistan', zone: 'Asia/Karachi', flag: '🇵🇰' },
    { city: 'Ngerulmud', country: 'Palau', zone: 'Pacific/Palau', flag: '🇵🇼' },
    { city: 'Ramallah', country: 'Palestine', zone: 'Asia/Hebron', flag: '🇵🇸' },
    { city: 'Panama City', country: 'Panama', zone: 'America/Panama', flag: '🇵🇦' },
    { city: 'Port Moresby', country: 'Papua New Guinea', zone: 'Pacific/Port_Moresby', flag: '🇵🇬' },
    { city: 'Asuncion', country: 'Paraguay', zone: 'America/Asuncion', flag: '🇵🇾' },
    { city: 'Lima', country: 'Peru', zone: 'America/Lima', flag: '🇵🇪' },
    { city: 'Manila', country: 'Philippines', zone: 'Asia/Manila', flag: '🇵🇭' },
    { city: 'Warsaw', country: 'Poland', zone: 'Europe/Warsaw', flag: '🇵🇱' },
    { city: 'Lisbon', country: 'Portugal', zone: 'Europe/Lisbon', flag: '🇵🇹' },
    { city: 'Doha', country: 'Qatar', zone: 'Asia/Qatar', flag: '🇶🇦' },
    { city: 'Bucharest', country: 'Romania', zone: 'Europe/Bucharest', flag: '🇷🇴' },
    { city: 'Moscow', country: 'Russia', zone: 'Europe/Moscow', flag: '🇷🇺' },
    { city: 'Kigali', country: 'Rwanda', zone: 'Africa/Kigali', flag: '🇷🇼' },
    { city: 'Basseterre', country: 'St. Kitts & Nevis', zone: 'America/St_Kitts', flag: '🇰🇳' },
    { city: 'Castries', country: 'St. Lucia', zone: 'America/St_Lucia', flag: '🇱🇨' },
    { city: 'Kingstown', country: 'St. Vincent', zone: 'America/St_Vincent', flag: '🇻🇨' },
    { city: 'Apia', country: 'Samoa', zone: 'Pacific/Apia', flag: '🇼🇸' },
    { city: 'San Marino', country: 'San Marino', zone: 'Europe/San_Marino', flag: '🇸🇲' },
    { city: 'Sao Tome', country: 'Sao Tome & Principe', zone: 'Africa/Sao_Tome', flag: '🇸🇹' },
    { city: 'Riyadh', country: 'Saudi Arabia', zone: 'Asia/Riyadh', flag: '🇸🇦' },
    { city: 'Dakar', country: 'Senegal', zone: 'Africa/Dakar', flag: '🇸🇳' },
    { city: 'Belgrade', country: 'Serbia', zone: 'Europe/Belgrade', flag: '🇷🇸' },
    { city: 'Victoria', country: 'Seychelles', zone: 'Indian/Mahe', flag: '🇸🇨' },
    { city: 'Freetown', country: 'Sierra Leone', zone: 'Africa/Freetown', flag: '🇸🇱' },
    { city: 'Singapore', country: 'Singapore', zone: 'Asia/Singapore', flag: '🇸🇬' },
    { city: 'Bratislava', country: 'Slovakia', zone: 'Europe/Bratislava', flag: '🇸🇰' },
    { city: 'Ljubljana', country: 'Slovenia', zone: 'Europe/Ljubljana', flag: '🇸🇮' },
    { city: 'Honiara', country: 'Solomon Islands', zone: 'Pacific/Guadalcanal', flag: '🇸🇧' },
    { city: 'Mogadishu', country: 'Somalia', zone: 'Africa/Mogadishu', flag: '🇸🇴' },
    { city: 'Pretoria', country: 'South Africa', zone: 'Africa/Johannesburg', flag: '🇿🇦' },
    { city: 'Seoul', country: 'South Korea', zone: 'Asia/Seoul', flag: '🇰🇷' },
    { city: 'Juba', country: 'South Sudan', zone: 'Africa/Juba', flag: '🇸🇸' },
    { city: 'Madrid', country: 'Spain', zone: 'Europe/Madrid', flag: '🇪🇸' },
    { city: 'Colombo', country: 'Sri Lanka', zone: 'Asia/Colombo', flag: '🇱🇰' },
    { city: 'Khartoum', country: 'Sudan', zone: 'Africa/Khartoum', flag: '🇸🇩' },
    { city: 'Paramaribo', country: 'Suriname', zone: 'America/Paramaribo', flag: '🇸🇷' },
    { city: 'Stockholm', country: 'Sweden', zone: 'Europe/Stockholm', flag: '🇸🇪' },
    { city: 'Bern', country: 'Switzerland', zone: 'Europe/Zurich', flag: '🇨🇭' },
    { city: 'Damascus', country: 'Syria', zone: 'Asia/Damascus', flag: '🇸🇾' },
    { city: 'Taipei', country: 'Taiwan', zone: 'Asia/Taipei', flag: '🇹🇼' },
    { city: 'Dushanbe', country: 'Tajikistan', zone: 'Asia/Dushanbe', flag: '🇹🇯' },
    { city: 'Dodoma', country: 'Tanzania', zone: 'Africa/Dar_es_Salaam', flag: '🇹🇿' },
    { city: 'Bangkok', country: 'Thailand', zone: 'Asia/Bangkok', flag: '🇹🇭' },
    { city: 'Lome', country: 'Togo', zone: 'Africa/Lome', flag: '🇹🇬' },
    { city: 'Nuku\'alofa', country: 'Tonga', zone: 'Pacific/Tongatapu', flag: '🇹🇴' },
    { city: 'Port of Spain', country: 'Trinidad & Tobago', zone: 'America/Port_of_Spain', flag: '🇹🇹' },
    { city: 'Tunis', country: 'Tunisia', zone: 'Africa/Tunis', flag: '🇹🇳' },
    { city: 'Ankara', country: 'Turkey', zone: 'Europe/Istanbul', flag: '🇹🇷' },
    { city: 'Ashgabat', country: 'Turkmenistan', zone: 'Asia/Ashgabat', flag: '🇹🇲' },
    { city: 'Funafuti', country: 'Tuvalu', zone: 'Pacific/Funafuti', flag: '🇹🇻' },
    { city: 'Kampala', country: 'Uganda', zone: 'Africa/Kampala', flag: '🇺🇬' },
    { city: 'Kyiv', country: 'Ukraine', zone: 'Europe/Kyiv', flag: '🇺🇦' },
    { city: 'Abu Dhabi', country: 'UAE', zone: 'Asia/Dubai', flag: '🇦🇪' },
    { city: 'London', country: 'UK', zone: 'Europe/London', flag: '🇬🇧' },
    { city: 'Montevideo', country: 'Uruguay', zone: 'America/Montevideo', flag: '🇺🇾' },
    { city: 'Washington DC', country: 'USA', zone: 'America/New_York', flag: '🇺🇸' },
    { city: 'Tashkent', country: 'Uzbekistan', zone: 'Asia/Tashkent', flag: '🇺🇿' },
    { city: 'Port Vila', country: 'Vanuatu', zone: 'Pacific/Efate', flag: '🇻🇺' },
    { city: 'Vatican City', country: 'Vatican', zone: 'Europe/Vatican', flag: '🇻🇦' },
    { city: 'Caracas', country: 'Venezuela', zone: 'America/Caracas', flag: '🇻🇪' },
    { city: 'Hanoi', country: 'Vietnam', zone: 'Asia/Ho_Chi_Minh', flag: '🇻🇳' },
    { city: 'Sana\'a', country: 'Yemen', zone: 'Asia/Aden', flag: '🇾🇪' },
    { city: 'Lusaka', country: 'Zambia', zone: 'Africa/Lusaka', flag: '🇿🇲' },
    { city: 'Harare', country: 'Zimbabwe', zone: 'Africa/Harare', flag: '🇿🇼' }
];
'use strict';
/* AETHER — Liquid Glass world clock. Vanilla JS, zero dependencies. */

/* ---------- i18n ---------- */
const I18N = {
  en: {
    tagline:'Liquid Glass World Clock', searchPh:'Search city or country…  (Ctrl+K)', tools:'⏱ Tools', toolsShort:'Tools',
    mapTitle:'🌍 Day & Night', plannerTitle:'🤝 Meeting Planner', plannerHint:'Pick up to 4 cities — click a column to preview that hour',
    add:'Add', useFavs:'★ Favorites', work:'Work 9–17', awake:'Awake 7–22', night:'Night', now:'Now',
    sort:'Sort', sortFav:'Favorites first', sortName:'Name', sortOffset:'UTC offset', sortTime:'Local time',
    empty:'No city found 🌌', live:'Live', footerNote:'Real solar math · Zero dependencies · Made with ❤️ & ☕',
    navClock:'Clock', navMap:'Map', navPlan:'Plan', navCities:'Cities',
    sunrise:'🌅 Sunrise', sunset:'🌇 Sunset', solarNoon:'☀️ Solar noon', dayLength:'🕰️ Day length',
    offset:'UTC offset', diff:'vs you', copyTime:'📋 Copy time', share:'🔗 Share', addPlanner:'🤝 Add to planner',
    toolsTitle:'⏱ Tools', stopwatch:'Stopwatch', timer:'Timer', alarm:'Alarm', start:'Start', pause:'Pause',
    reset:'Reset', lap:'Lap', minutes:'min', seconds:'sec', alarmLabelPh:'Label (e.g. Wake up)', addAlarm:'Add alarm',
    alarmNote:'Alarms ring while this page is open.',
    all:'All', asia:'Asia', europe:'Europe', americas:'Americas', africa:'Africa', oceania:'Oceania',
    favorites:'★ Favorites', day:'☀️ Day', nightF:'🌙 Night',
    greetNight:'Good night 🌙', greetMorning:'Good morning ☀️', greetAfternoon:'Good afternoon 🌤️', greetEvening:'Good evening 🌇',
    ahead:'ahead', behind:'behind', sameTime:'same time as you', dayOf:'of the day',
    scrubbed:'⏳ Previewing', fromNow:'from now', bestOverlap:'Best overlap', yourTime:'your time',
    copied:'Copied 📋', linkCopied:'Link copied 🔗', favAdded:'Added to favorites ★', favRemoved:'Removed from favorites',
    plannerFull:'Planner holds up to 4 cities', plannerAdded:'Added to planner 🤝', alreadyPlanner:'Already in planner',
    timerDone:'⏰ Timer finished!', alarmRing:'🔔 Alarm', cities:'cities', estimated:'estimated coords',
    polarDay:'Polar day — sun never sets', polarNight:'Polar night — sun never rises',
    dstActive:'Daylight saving time is in effect', dstObserved:'Observes daylight saving time', dstNone:'No daylight saving time',
    mapCaption:'Live solar terminator · click a dot', theme:'Theme', lapWord:'Lap',
  },
  fa: {
    tagline:'ساعت جهانی لیکویید گلس', searchPh:'جستجوی شهر یا کشور…  (Ctrl+K)', tools:'⏱ ابزارها', toolsShort:'ابزارها',
    mapTitle:'🌍 روز و شب', plannerTitle:'🤝 برنامه‌ریز جلسه', plannerHint:'تا ۴ شهر انتخاب کن — روی یک ستون کلیک کن تا آن ساعت را ببینی',
    add:'افزودن', useFavs:'★ علاقه‌مندی‌ها', work:'کاری ۹ تا ۱۷', awake:'بیدار ۷ تا ۲۲', night:'شب', now:'الان',
    sort:'مرتب‌سازی', sortFav:'علاقه‌مندی‌ها اول', sortName:'نام', sortOffset:'اختلاف UTC', sortTime:'ساعت محلی',
    empty:'شهری پیدا نشد 🌌', live:'زنده', footerNote:'محاسبات واقعی خورشیدی · بدون وابستگی · ساخته‌شده با ❤️ و ☕',
    navClock:'ساعت', navMap:'نقشه', navPlan:'جلسه', navCities:'شهرها',
    sunrise:'🌅 طلوع آفتاب', sunset:'🌇 غروب آفتاب', solarNoon:'☀️ ظهر خورشیدی', dayLength:'🕰️ طول روز',
    offset:'اختلاف با UTC', diff:'نسبت به تو', copyTime:'📋 کپی ساعت', share:'🔗 اشتراک', addPlanner:'🤝 افزودن به جلسه',
    toolsTitle:'⏱ ابزارها', stopwatch:'کرنومتر', timer:'تایمر', alarm:'زنگ', start:'شروع', pause:'مکث',
    reset:'ریست', lap:'دور', minutes:'دقیقه', seconds:'ثانیه', alarmLabelPh:'برچسب (مثلاً بیدار شو)', addAlarm:'افزودن زنگ',
    alarmNote:'زنگ‌ها وقتی این صفحه باز است به صدا درمی‌آیند.',
    all:'همه', asia:'آسیا', europe:'اروپا', americas:'آمریکا', africa:'آفریقا', oceania:'اقیانوسیه',
    favorites:'★ علاقه‌مندی‌ها', day:'☀️ روز', nightF:'🌙 شب',
    greetNight:'شب بخیر 🌙', greetMorning:'صبح بخیر ☀️', greetAfternoon:'ظهر بخیر 🌤️', greetEvening:'عصر بخیر 🌇',
    ahead:'جلوتر', behind:'عقب‌تر', sameTime:'هم‌ساعت با تو', dayOf:'از روز گذشته',
    scrubbed:'⏳ پیش‌نمایش', fromNow:'از الان', bestOverlap:'بهترین هم‌پوشانی', yourTime:'ساعت تو',
    copied:'کپی شد 📋', linkCopied:'لینک کپی شد 🔗', favAdded:'به علاقه‌مندی‌ها اضافه شد ★', favRemoved:'از علاقه‌مندی‌ها حذف شد',
    plannerFull:'برنامه‌ریز حداکثر ۴ شهر می‌گیرد', plannerAdded:'به برنامه‌ریز اضافه شد 🤝', alreadyPlanner:'از قبل در برنامه‌ریز هست',
    timerDone:'⏰ تایمر تمام شد!', alarmRing:'🔔 زنگ', cities:'شهر', estimated:'مختصات تقریبی',
    polarDay:'روز قطبی — خورشید غروب نمی‌کند', polarNight:'شب قطبی — خورشید طلوع نمی‌کند',
    dstActive:'ساعت تابستانی فعال است', dstObserved:'ساعت تابستانی دارد', dstNone:'ساعت تابستانی ندارد',
    mapCaption:'خط جدایی روز و شب زنده · روی نقطه کلیک کن', theme:'تم', lapWord:'دور',
  },
};

/* ---------- Coordinates (lat, lon) for major cities ---------- */
const COORDS = {
'Tehran':[35.69,51.39],'Kabul':[34.53,69.17],'Tirana':[41.33,19.82],'Algiers':[36.75,3.06],'Luanda':[-8.84,13.23],
'Buenos Aires':[-34.60,-58.38],'Yerevan':[40.19,44.51],'Canberra':[-35.28,149.13],'Vienna':[48.21,16.37],'Baku':[40.41,49.87],
'Dhaka':[23.81,90.41],'Minsk':[53.90,27.56],'Brussels':[50.85,4.35],'Brasilia':[-15.79,-47.88],'Sofia':[42.70,23.32],
'Ottawa':[45.42,-75.70],'Santiago':[-33.45,-70.67],'Beijing':[39.90,116.40],'Bogota':[4.71,-74.07],'San Jose':[9.93,-84.09],
'Zagreb':[45.81,15.98],'Havana':[23.11,-82.37],'Nicosia':[35.19,33.38],'Prague':[50.08,14.44],'Copenhagen':[55.68,12.57],
'Santo Domingo':[18.49,-69.93],'Kinshasa':[-4.44,15.27],'Quito':[-0.18,-78.47],'Cairo':[30.04,31.24],'Tallinn':[59.44,24.75],
'Addis Ababa':[9.03,38.74],'Suva':[-18.12,178.44],'Helsinki':[60.17,24.94],'Paris':[48.86,2.35],'Tbilisi':[41.72,44.78],
'Berlin':[52.52,13.40],'Accra':[5.60,-0.19],'Athens':[37.98,23.73],'Guatemala City':[14.63,-90.55],'Reykjavik':[64.15,-21.94],
'New Delhi':[28.61,77.21],'Jakarta':[-6.21,106.85],'Baghdad':[33.31,44.36],'Dublin':[53.35,-6.26],'Jerusalem':[31.77,35.21],
'Rome':[41.90,12.50],'Kingston':[17.99,-76.79],'Tokyo':[35.68,139.69],'Amman':[31.95,35.93],'Astana':[51.17,71.43],
'Nairobi':[-1.29,36.82],'Kuwait City':[29.38,47.99],'Bishkek':[42.87,74.59],'Vientiane':[17.97,102.60],'Riga':[56.95,24.11],
'Beirut':[33.89,35.50],'Tripoli':[32.90,13.19],'Vilnius':[54.69,25.28],'Antananarivo':[-18.91,47.54],'Kuala Lumpur':[3.14,101.69],
'Mexico City':[19.43,-99.13],'Chisinau':[47.01,28.86],'Ulaanbaatar':[47.89,106.91],'Rabat':[34.02,-6.84],'Maputo':[-25.97,32.57],
'Naypyidaw':[19.76,96.17],'Windhoek':[-22.56,17.07],'Kathmandu':[27.71,85.32],'Amsterdam':[52.37,4.90],'Wellington':[-41.29,174.78],
'Abuja':[9.06,7.49],'Pyongyang':[39.03,125.75],'Oslo':[59.91,10.75],'Muscat':[23.59,58.41],'Islamabad':[33.73,73.09],
'Panama City':[8.98,-79.52],'Port Moresby':[-9.44,147.18],'Lima':[-12.05,-77.04],'Manila':[14.60,120.98],'Warsaw':[52.23,21.01],
'Lisbon':[38.72,-9.14],'Doha':[25.29,51.53],'Bucharest':[44.43,26.10],'Moscow':[55.76,37.62],'Riyadh':[24.71,46.68],
'Dakar':[14.72,-17.47],'Belgrade':[44.82,20.46],'Singapore':[1.35,103.82],'Bratislava':[48.15,17.11],'Mogadishu':[2.05,45.32],
'Pretoria':[-25.75,28.19],'Seoul':[37.57,126.98],'Madrid':[40.42,-3.70],'Colombo':[6.93,79.86],'Khartoum':[15.50,32.53],
'Stockholm':[59.33,18.07],'Bern':[46.95,7.45],'Damascus':[33.51,36.29],'Taipei':[25.03,121.57],'Dushanbe':[38.56,68.79],
'Dodoma':[-6.16,35.75],'Bangkok':[13.76,100.50],'Tunis':[36.81,10.18],'Ankara':[39.93,32.86],'Ashgabat':[37.95,58.38],
'Kampala':[0.35,32.58],'Kyiv':[50.45,30.52],'Abu Dhabi':[24.45,54.38],'London':[51.51,-0.13],'Montevideo':[-34.90,-56.16],
'Washington DC':[38.91,-77.04],'Tashkent':[41.31,69.24],'Caracas':[10.48,-66.90],'Hanoi':[21.03,105.85],'Lusaka':[-15.39,28.32],
'Harare':[-17.83,31.05],'Budapest':[47.50,19.04],'La Paz':[-16.49,-68.12],'San Salvador':[13.69,-89.22],'Managua':[12.11,-86.24],
'Asuncion':[-25.26,-57.58],'Sarajevo':[43.86,18.41],'Skopje':[41.99,21.43],'Podgorica':[42.43,19.26],'Ljubljana':[46.05,14.51],
'Valletta':[35.90,14.51],'Luxembourg':[49.61,6.13],'Monaco':[43.74,7.42],'Ramallah':[31.90,35.20],'Male':[4.18,73.51],
'Thimphu':[27.47,89.64],'Phnom Penh':[11.54,104.92],'Bandar Seri Begawan':[4.89,114.94],'Dili':[-8.56,125.57],
'Port Louis':[-20.16,57.50],'Victoria':[-4.62,55.45],'Apia':[-13.85,-171.75],'Nuku\'alofa':[-21.14,-175.20],
'Honiara':[-9.43,159.95],'Port Vila':[-17.74,168.31],'Tarawa':[1.43,173.00],'Majuro':[7.12,171.27],'Palikir':[6.92,158.16],
'Yaren':[-0.55,166.92],'Funafuti':[-8.52,179.20],'Ngerulmud':[7.50,134.62],'Reykjavík':[64.15,-21.94],
};

/* ---------- State ---------- */
const store = {
  get(k, d) { try { const v = localStorage.getItem('aether_' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('aether_' + k, JSON.stringify(v)); } catch {} },
};
const state = {
  lang: store.get('lang', 'en'),
  theme: store.get('theme', 'midnight'),
  is24: store.get('is24', true),
  favorites: (() => { try { return JSON.parse(localStorage.getItem('aether_favs')) || []; } catch { return []; } })(),
  filter: 'all', sort: store.get('sort', 'fav'), query: '',
  scrubMin: 0,
  planner: store.get('planner', ['Asia/Tehran', 'Europe/London', 'America/New_York', 'Asia/Tokyo']),
  alarms: store.get('alarms', []),
  modalZone: null,
};
const THEMES = [
  ['midnight', 'linear-gradient(135deg,#1d4ed8,#7c3aed)'], ['indigo', 'linear-gradient(135deg,#4338ca,#a21caf)'],
  ['petroleum', 'linear-gradient(135deg,#0f766e,#0369a1)'], ['aurora', 'linear-gradient(135deg,#15803d,#0e7490)'],
  ['rose', 'linear-gradient(135deg,#be185d,#7e22ce)'], ['cream', 'linear-gradient(135deg,#fbbf24,#f9a8d4)'],
];
const $ = (s, el) => (el || document).querySelector(s);
const $$ = (s, el) => [...(el || document).querySelectorAll(s)];
const t = (k) => (I18N[state.lang] && I18N[state.lang][k]) || I18N.en[k] || k;
const byZone = new Map(DB.map(c => [c.zone, c]));
const localZone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
const nowDate = () => new Date(Date.now() + state.scrubMin * 60000);
function digits(s) {
  s = String(s);
  return state.lang === 'fa' ? s.replace(/[0-9]/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]) : s;
}
function toast(msg) {
  const el = document.createElement('div');
  el.className = 'toast'; el.textContent = msg;
  $('#toasts').appendChild(el);
  setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 380); }, 2600);
}

/* ---------- Timezone helpers ---------- */
const fmtCache = new Map();
function formatter(zone, opts) {
  const key = zone + '|' + JSON.stringify(opts);
  if (!fmtCache.has(key)) fmtCache.set(key, new Intl.DateTimeFormat('en-GB', { timeZone: zone, ...opts }));
  return fmtCache.get(key);
}
function zoneParts(zone, date) {
  const parts = formatter(zone, { hour: 'numeric', minute: 'numeric', second: 'numeric', hour12: false, year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(date);
  const get = (type) => parseInt(parts.find(p => p.type === type).value, 10);
  return { h: get('hour') % 24, m: get('minute'), s: get('second'), y: get('year'), mo: get('month'), d: get('day') };
}
/** UTC offset of zone at date, in minutes (east positive). */
function offsetMin(zone, date) {
  const p = zoneParts(zone, date);
  const asUTC = Date.UTC(p.y, p.mo - 1, p.d, p.h, p.m, p.s);
  return Math.round((asUTC - Math.floor(date.getTime() / 1000) * 1000) / 60000);
}
function offsetLabel(zone, date) {
  const o = offsetMin(zone, date);
  const sign = o < 0 ? '−' : '+';
  const a = Math.abs(o), h = Math.floor(a / 60), m = a % 60;
  return 'UTC' + sign + digits(h) + (m ? ':' + digits(String(m).padStart(2, '0')) : '');
}
function fmtTime(zone, date, withSec) {
  const p = zoneParts(zone, date);
  let h = p.h, suffix = '';
  if (!state.is24) { suffix = h < 12 ? ' AM' : ' PM'; h = h % 12 || 12; }
  const base = String(h).padStart(2, '0') + ':' + String(p.m).padStart(2, '0') +
    (withSec ? ':' + String(p.s).padStart(2, '0') : '');
  return digits(base) + suffix;
}
function fmtDate(zone, date) {
  const loc = state.lang === 'fa' ? 'fa-IR-u-ca-gregory' : 'en-GB';
  return new Intl.DateTimeFormat(loc, { timeZone: zone, weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }).format(date);
}
function fmtJalali(zone, date) {
  try {
    return new Intl.DateTimeFormat('fa-IR-u-ca-persian', { timeZone: zone, weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(date);
  } catch { return ''; }
}
function continentOf(city) {
  const z = city.zone;
  if (z.startsWith('Asia/') || z === 'Indian/Maldives') return 'asia';
  if (z.startsWith('Europe/') || z.startsWith('Atlantic/Reykjavik') || z.startsWith('Atlantic/Cape')) return 'europe';
  if (z.startsWith('Africa/') || z.startsWith('Indian/')) return 'africa';
  if (z.startsWith('America/') || z.startsWith('Atlantic/')) return 'americas';
  return 'oceania';
}
function coordsOf(city, date) {
  const c = COORDS[city.city];
  if (c) return { lat: c[0], lon: c[1], exact: true };
  const lon = Math.max(-180, Math.min(180, offsetMin(city.zone, date || nowDate()) / 60 * 15));
  const latByCont = { asia: 32, europe: 50, africa: 6, americas: 12, oceania: -18 };
  return { lat: latByCont[continentOf(city)] ?? 20, lon, exact: false };
}

/* ---------- Solar math (NOAA approximation) ---------- */
const RAD = Math.PI / 180;
function solarParams(date) {
  const start = Date.UTC(date.getUTCFullYear(), 0, 0);
  const doy = Math.floor((date.getTime() - start) / 86400000);
  const hourUTC = date.getUTCHours() + date.getUTCMinutes() / 60;
  const gamma = 2 * Math.PI / 365 * (doy - 1 + (hourUTC - 12) / 24);
  const eqtime = 229.18 * (0.000075 + 0.001868 * Math.cos(gamma) - 0.032077 * Math.sin(gamma)
    - 0.014615 * Math.cos(2 * gamma) - 0.040849 * Math.sin(2 * gamma)); // minutes
  const decl = 0.006918 - 0.399912 * Math.cos(gamma) + 0.070257 * Math.sin(gamma)
    - 0.006758 * Math.cos(2 * gamma) + 0.000907 * Math.sin(2 * gamma)
    - 0.002697 * Math.cos(3 * gamma) + 0.00148 * Math.sin(3 * gamma); // radians
  return { eqtime, decl };
}
/** Sunrise/sunset/solar-noon as minutes-of-day in the city's local time. */
function sunTimes(city, date) {
  const { lat, lon, exact } = coordsOf(city, date);
  const { eqtime, decl } = solarParams(date);
  const latR = lat * RAD;
  const cosHa = (Math.cos(90.833 * RAD) / (Math.cos(latR) * Math.cos(decl))) - Math.tan(latR) * Math.tan(decl);
  const off = offsetMin(city.zone, date);
  const noonUTC = 720 - 4 * lon - eqtime;
  const noon = ((noonUTC + off) % 1440 + 1440) % 1440;
  if (cosHa < -1) return { polar: 'day', noon, exact };
  if (cosHa > 1) return { polar: 'night', noon, exact };
  const ha = Math.acos(cosHa) / RAD; // degrees
  const sunrise = ((720 - 4 * (lon + ha) - eqtime + off) % 1440 + 1440) % 1440;
  const sunset = ((720 - 4 * (lon - ha) - eqtime + off) % 1440 + 1440) % 1440;
  return { sunrise, sunset, noon, dayLength: 8 * ha, exact };
}
function fmtMinutes(mins) {
  mins = ((Math.round(mins) % 1440) + 1440) % 1440;
  let h = Math.floor(mins / 60), m = mins % 60, suffix = '';
  if (!state.is24) { suffix = h < 12 ? ' AM' : ' PM'; h = h % 12 || 12; }
  return digits(String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0')) + suffix;
}
/** cos(zenith): >0 day, ~0 terminator, <0 night. */
function sunCosZenith(lat, lon, date) {
  const { eqtime, decl } = solarParams(date);
  const utcMin = date.getUTCHours() * 60 + date.getUTCMinutes() + date.getUTCSeconds() / 60;
  let tst = (utcMin + eqtime + 4 * lon) % 1440; if (tst < 0) tst += 1440;
  const ha = (tst / 4 - 180) * RAD;
  const latR = lat * RAD;
  return Math.sin(latR) * Math.sin(decl) + Math.cos(latR) * Math.cos(decl) * Math.cos(ha);
}
function solarState(city, date) {
  const { lat, lon } = coordsOf(city, date);
  const cz = sunCosZenith(lat, lon, date);
  if (cz > 0.06) return 'day';
  if (cz > -0.12) return 'dusk';
  return 'night';
}
function subsolarPoint(date) {
  const { eqtime, decl } = solarParams(date);
  const utcMin = date.getUTCHours() * 60 + date.getUTCMinutes() + date.getUTCSeconds() / 60;
  let lon = (720 - eqtime - utcMin) / 4;
  lon = ((lon + 540) % 360) - 180;
  return { lat: decl / RAD, lon };
}

/* ---------- World map (dot-matrix from coarse continent polygons) ---------- */
const LAND = [
  // North America
  [[-168,66],[-158,71],[-140,70],[-128,70],[-117,69],[-105,68],[-95,69],[-88,66],[-82,66],[-78,62],[-72,62],[-65,60],[-60,52],[-65,45],[-70,42],[-74,39],[-76,35],[-80,32],[-81,26],[-84,30],[-89,30],[-94,29],[-97,26],[-97,22],[-94,18],[-90,21],[-87,21],[-88,16],[-83,9],[-79,9],[-83,15],[-87,13],[-92,15],[-97,16],[-102,18],[-105,20],[-108,23],[-110,24],[-114,29],[-117,33],[-121,35],[-124,40],[-124,46],[-128,51],[-133,56],[-140,60],[-152,58],[-158,56],[-162,58],[-166,60]],
  // Greenland
  [[-58,64],[-52,60],[-44,60],[-40,63],[-32,68],[-22,70],[-20,76],[-28,82],[-45,82],[-58,78],[-62,72]],
  // South America
  [[-79,9],[-75,11],[-71,12],[-64,10],[-60,8],[-52,5],[-50,0],[-44,-3],[-35,-8],[-39,-13],[-40,-21],[-48,-26],[-52,-33],[-58,-39],[-62,-41],[-65,-45],[-67,-50],[-68,-54],[-71,-54],[-74,-50],[-73,-44],[-73,-37],[-71,-30],[-70,-20],[-70,-18],[-75,-15],[-77,-12],[-80,-5],[-80,1],[-77,4],[-77,7]],
  // Africa
  [[-6,35],[3,37],[10,37],[11,34],[20,32],[30,31],[32,31],[35,28],[38,22],[40,15],[43,12],[48,11],[51,12],[48,5],[42,-2],[40,-10],[38,-18],[35,-24],[32,-29],[27,-34],[20,-35],[17,-32],[15,-27],[12,-18],[13,-12],[9,-1],[9,4],[4,6],[-3,5],[-8,5],[-13,8],[-17,15],[-17,21],[-16,24],[-13,28],[-9,31]],
  // Eurasia
  [[-9,37],[-9,43],[-2,44],[-1,46],[-5,48],[0,49],[2,51],[5,53],[8,55],[8,57],[10,59],[5,60],[5,62],[10,64],[14,67],[18,69],[25,71],[32,70],[40,67],[48,68],[58,69],[68,70],[78,72],[90,75],[100,77],[110,74],[120,73],[130,72],[140,72],[150,70],[160,70],[170,67],[178,66],[178,64],[170,60],[162,58],[156,51],[150,45],[142,42],[140,38],[135,35],[129,33],[122,31],[120,26],[114,22],[108,16],[107,9],[104,2],[100,6],[98,10],[94,17],[92,21],[88,22],[85,19],[80,13],[77,8],[74,13],[72,19],[68,23],[66,25],[61,25],[57,27],[52,26],[50,29],[48,30],[43,12],[44,12],[48,14],[55,17],[59,22],[58,23],[52,25],[50,24],[48,28],[43,29],[39,21],[35,28],[34,31],[36,36],[30,36],[27,37],[22,37],[19,40],[15,38],[16,40],[12,44],[8,44],[3,43],[3,39],[0,38],[-2,37]],
  // SE Asia / Indonesia blobs
  [[95,5],[100,0],[105,-4],[110,-6],[115,-8],[120,-9],[126,-8],[131,-3],[136,-2],[141,-3],[146,-6],[150,-9],[147,-9],[142,-8],[136,-7],[130,-8],[124,-10],[118,-10],[112,-8],[106,-7],[101,-3],[97,2]],
  [[109,1],[113,4],[117,6],[119,1],[117,-3],[113,-3],[110,-2]],
  // Australia
  [[113,-22],[114,-28],[115,-34],[118,-35],[124,-33],[130,-32],[135,-35],[138,-36],[140,-38],[145,-38],[150,-37],[153,-30],[153,-25],[151,-24],[149,-20],[146,-19],[143,-15],[142,-11],[141,-13],[140,-18],[136,-15],[136,-12],[132,-11],[130,-13],[126,-14],[122,-17],[118,-20],[114,-21]],
  // Japan / UK / NZ / Madagascar / Philippines
  [[130,31],[133,34],[137,35],[140,36],[141,40],[142,44],[140,42],[139,38],[136,35],[132,33],[130,32]],
  [[-5,50],[-3,53],[-5,55],[-3,58],[-1,57],[0,53],[1,51]],
  [[167,-45],[170,-43],[173,-41],[175,-37],[178,-37],[176,-40],[174,-41],[171,-44],[168,-47]],
  [[44,-16],[47,-14],[50,-16],[48,-20],[47,-24],[45,-25],[44,-21],[43,-18]],
  [[120,18],[122,16],[122,13],[121,10],[120,8],[119,11],[120,14]],
];
function pointInPoly(lon, lat, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if ((yi > lat) !== (yj > lat) && lon < (xj - xi) * (lat - yi) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}
const landDots = (() => {
  const dots = [];
  for (let lat = 82; lat >= -58; lat -= 2.1) {
    for (let lon = -179; lon <= 179; lon += 2.1) {
      if (LAND.some(p => pointInPoly(lon, lat, p))) dots.push([lon, lat]);
    }
  }
  return dots;
})();
const MAP_MAJOR = ['Tehran','London','Paris','Berlin','Moscow','Dubai','New Delhi','Beijing','Tokyo','Singapore','Sydney','Auckland','Los Angeles','New York','Chicago','Toronto','Mexico City','Sao Paulo','Buenos Aires','Lima','Cairo','Lagos','Johannesburg','Nairobi','Reykjavik','Seoul','Bangkok','Jakarta','Karachi','Istanbul'];
let mapDots = []; // {x,y,city} in CSS pixels for hit-testing
function drawMap() {
  const canvas = $('#worldMap');
  const wrap = canvas.parentElement;
  const W = wrap.clientWidth;
  if (!W) return;
  const H = Math.round(W * 0.47);
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  if (canvas.width !== W * dpr) { canvas.width = W * dpr; canvas.height = H * dpr; canvas.style.height = H + 'px'; }
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, W, H);
  const date = nowDate();
  const cream = state.theme === 'cream';
  const px = (lon) => (lon + 180) / 360 * W;
  const py = (lat) => (84 - lat) / 146 * H;
  // graticule
  ctx.strokeStyle = cream ? 'rgba(90,70,40,.12)' : 'rgba(255,255,255,.07)';
  ctx.lineWidth = 1;
  for (let lon = -150; lon <= 150; lon += 30) { ctx.beginPath(); ctx.moveTo(px(lon), 0); ctx.lineTo(px(lon), H); ctx.stroke(); }
  for (let lat = -30; lat <= 60; lat += 30) { ctx.beginPath(); ctx.moveTo(0, py(lat)); ctx.lineTo(W, py(lat)); ctx.stroke(); }
  // land dots shaded by sun
  const r = Math.max(1.4, W / 420);
  for (const [lon, lat] of landDots) {
    const cz = sunCosZenith(lat, lon, date);
    let fill;
    if (cz > 0.12) fill = cream ? 'rgba(180,120,30,.85)' : 'rgba(253,224,71,.9)';
    else if (cz > -0.08) fill = 'rgba(251,146,60,.95)';
    else if (cz > -0.3) fill = cream ? 'rgba(90,90,140,.55)' : 'rgba(129,140,248,.55)';
    else fill = cream ? 'rgba(70,70,110,.4)' : 'rgba(100,116,199,.38)';
    ctx.fillStyle = fill;
    ctx.beginPath(); ctx.arc(px(lon), py(lat), r, 0, 6.283); ctx.fill();
  }
  // terminator glow line
  const sub = subsolarPoint(date);
  ctx.strokeStyle = 'rgba(251,191,36,.55)'; ctx.lineWidth = 1.6;
  ctx.shadowColor = 'rgba(251,191,36,.8)'; ctx.shadowBlur = 8;
  ctx.beginPath();
  let started = false;
  for (let lon = -180; lon <= 180; lon += 2) {
    const denom = Math.tan(sub.lat * RAD);
    if (Math.abs(denom) < 1e-4) break;
    let tLat = Math.atan(-Math.cos((lon - sub.lon) * RAD) / denom) / RAD;
    tLat = Math.max(-84, Math.min(84, tLat));
    const x = px(lon), y = py(tLat);
    if (!started) { ctx.moveTo(x, y); started = true; } else ctx.lineTo(x, y);
  }
  ctx.stroke(); ctx.shadowBlur = 0;
  // subsolar marker
  ctx.font = `${Math.max(14, W / 46)}px serif`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('☀️', px(sub.lon), py(sub.lat));
  // city dots: favorites + majors with known coords
  mapDots = [];
  const seen = new Set();
  const addDot = (city, fav) => {
    if (!city || seen.has(city.zone)) return;
    seen.add(city.zone);
    const { lat, lon, exact } = coordsOf(city, date);
    if (!exact) return;
    const x = px(lon), y = py(lat);
    mapDots.push({ x, y, city });
    ctx.beginPath(); ctx.arc(x, y, fav ? 5 : 3.6, 0, 6.283);
    ctx.fillStyle = fav ? '#fbbf24' : (cream ? '#7c2d12' : '#fff');
    ctx.fill();
    ctx.lineWidth = 1.6; ctx.strokeStyle = fav ? '#fff' : 'rgba(251,191,36,.9)'; ctx.stroke();
  };
  DB.filter(c => MAP_MAJOR.includes(c.city) || c.city === 'Abu Dhabi').forEach(c => addDot(c, false));
  // synthetic majors not in DB names (Dubai/Istanbul/Los Angeles/New York/Chicago/Toronto/Sao Paulo/Lagos/Johannesburg/Karachi)
  const extra = [
    ['Dubai','UAE','Asia/Dubai','🇦🇪',25.20,55.27],['Istanbul','Turkey','Europe/Istanbul','🇹🇷',41.01,28.98],
    ['Los Angeles','USA','America/Los_Angeles','🇺🇸',34.05,-118.24],['New York','USA','America/New_York','🇺🇸',40.71,-74.01],
    ['Chicago','USA','America/Chicago','🇺🇸',41.88,-87.63],['Toronto','Canada','America/Toronto','🇨🇦',43.65,-79.38],
    ['Sao Paulo','Brazil','America/Sao_Paulo','🇧🇷',-23.55,-46.63],['Lagos','Nigeria','Africa/Lagos','🇳🇬',6.52,3.37],
    ['Johannesburg','South Africa','Africa/Johannesburg','🇿🇦',-26.20,28.05],['Karachi','Pakistan','Asia/Karachi','🇵🇰',24.86,67.00],
    ['Sydney','Australia','Australia/Sydney','🇦🇺',-33.87,151.21],['Auckland','New Zealand','Pacific/Auckland','🇳🇿',-36.85,174.76],
  ];
  for (const [city, country, zone, flag, lat, lon] of extra) {
    if (seen.has(zone) && byZone.get(zone) && byZone.get(zone).city === city) continue;
    const x = px(lon), y = py(lat);
    mapDots.push({ x, y, city: { city, country, zone, flag } });
    ctx.beginPath(); ctx.arc(x, y, 3.6, 0, 6.283);
    ctx.fillStyle = cream ? '#7c2d12' : '#fff'; ctx.fill();
    ctx.lineWidth = 1.6; ctx.strokeStyle = 'rgba(251,191,36,.9)'; ctx.stroke();
  }
  state.favorites.forEach(z => addDot(byZone.get(z), true));
  $('#mapCaption').textContent = t('mapCaption') + ' · ' + fmtTime(localZone, date, false);
}

/* ---------- Analog clocks ---------- */
function setAnalog(el, zone, date) {
  if (!el) return;
  const p = zoneParts(zone, date);
  const ms = date.getMilliseconds();
  const s = p.s + ms / 1000, m = p.m + s / 60, h = (p.h % 12) + m / 60;
  el.querySelector('.second').style.transform = `rotate(${s * 6}deg)`;
  el.querySelector('.minute').style.transform = `rotate(${m * 6}deg)`;
  el.querySelector('.hour').style.transform = `rotate(${h * 30}deg)`;
}

/* ---------- Hero ---------- */
function renderHero() {
  const date = nowDate();
  const p = zoneParts(localZone, date);
  let h = p.h, suffix = '';
  if (!state.is24) { suffix = h < 12 ? ' AM' : ' PM'; h = h % 12 || 12; }
  $('#heroClock').innerHTML = digits(String(h).padStart(2, '0') + ':' + String(p.m).padStart(2, '0')) +
    '<span class="hero-sec">:' + digits(String(p.s).padStart(2, '0')) + '</span>' + suffix;
  $('#greeting').textContent = p.h < 5 ? t('greetNight') : p.h < 12 ? t('greetMorning') : p.h < 17 ? t('greetAfternoon') : p.h < 22 ? t('greetEvening') : t('greetNight');
  $('#heroDate').textContent = fmtDate(localZone, date);
  $('#heroJalali').textContent = fmtJalali(localZone, date);
  $('#heroZone').textContent = '📍 ' + localZone.replace(/_/g, ' ');
  $('#heroOffset').textContent = offsetLabel(localZone, date);
  const pct = Math.round((p.h * 3600 + p.m * 60 + p.s) / 864);
  $('#dayProgress').style.width = pct + '%';
  $('#dayProgressLabel').textContent = digits(pct) + '% ' + t('dayOf');
  const badge = $('#scrubBadge');
  if (state.scrubMin !== 0) {
    badge.classList.remove('hidden');
    badge.textContent = t('scrubbed') + ' ' + fmtTime(localZone, date, false) + ' (' + scrubText() + ')';
  } else badge.classList.add('hidden');
  setAnalog($('#heroAnalog'), localZone, date);
}
function scrubText() {
  const m = state.scrubMin;
  if (!m) return t('now');
  const sign = m > 0 ? '+' : '−', a = Math.abs(m);
  const h = Math.floor(a / 60), mm = a % 60;
  return sign + digits(h) + 'h' + (mm ? digits(String(mm).padStart(2, '0')) + 'm' : '') + ' ' + t('fromNow');
}

/* ---------- Cards ---------- */
const cardRefs = new Map();
function diffText(zone, date) {
  const d = offsetMin(zone, date) - offsetMin(localZone, date);
  if (d === 0) return t('sameTime');
  const a = Math.abs(d), h = Math.floor(a / 60), m = a % 60;
  return digits((d > 0 ? '+' : '−') + h + 'h' + (m ? String(m).padStart(2, '0') + 'm' : '')) + ' ' + (d > 0 ? t('ahead') : t('behind'));
}
function visibleCities(date) {
  let list = DB.filter(c => {
    if (state.query && !(c.city + ' ' + c.country + ' ' + c.zone).toLowerCase().includes(state.query)) return false;
    const f = state.filter;
    if (f === 'all') return true;
    if (f === 'favorites') return state.favorites.includes(c.zone);
    if (f === 'day') return solarState(c, date) === 'day';
    if (f === 'night') return solarState(c, date) === 'night';
    return continentOf(c) === f;
  });
  const favFirst = (a, b) => (state.favorites.includes(b.zone) ? 1 : 0) - (state.favorites.includes(a.zone) ? 1 : 0);
  if (state.sort === 'name') list.sort((a, b) => a.city.localeCompare(b.city));
  else if (state.sort === 'offset') list.sort((a, b) => offsetMin(a.zone, date) - offsetMin(b.zone, date));
  else if (state.sort === 'time') list.sort((a, b) => {
    const pa = zoneParts(a.zone, date), pb = zoneParts(b.zone, date);
    return (pa.h * 60 + pa.m) - (pb.h * 60 + pb.m);
  });
  else list.sort((a, b) => favFirst(a, b) || a.city.localeCompare(b.city));
  if (state.sort !== 'fav') list.sort(favFirst);
  return list;
}
function renderCards() {
  const date = nowDate();
  const list = visibleCities(date);
  const grid = $('#grid');
  grid.innerHTML = '';
  cardRefs.clear();
  $('#emptyState').classList.toggle('hidden', list.length > 0);
  const frag = document.createDocumentFragment();
  list.forEach((city, i) => {
    const el = document.createElement('article');
    el.className = 'card glass' + (state.favorites.includes(city.zone) ? ' is-fav' : '');
    el.style.animationDelay = Math.min(i * 18, 700) + 'ms';
    el.tabIndex = 0;
    el.innerHTML =
      '<button class="icon-btn star-btn' + (state.favorites.includes(city.zone) ? ' on' : '') + '" title="★">★</button>' +
      '<div class="card-actions"><button class="icon-btn copy-btn" title="📋">📋</button></div>' +
      '<div class="card-top"><div><h3></h3><p class="country"></p></div><span class="flag"></span></div>' +
      '<div class="card-time">--:--:--</div><div class="card-date"></div>' +
      '<div class="card-foot"><span class="badge"></span><span class="diff"></span><span class="sun-ico"></span></div>';
    el.querySelector('h3').textContent = city.city;
    el.querySelector('.country').textContent = city.country;
    el.querySelector('.flag').textContent = city.flag;
    el.querySelector('.star-btn').addEventListener('click', (e) => { e.stopPropagation(); toggleFav(city.zone); });
    el.querySelector('.copy-btn').addEventListener('click', (e) => { e.stopPropagation(); copyCityTime(city); });
    el.addEventListener('click', () => openModal(city));
    el.addEventListener('keydown', (e) => { if (e.key === 'Enter') openModal(city); });
    cardRefs.set(city.zone + '|' + city.city, {
      city, el,
      time: el.querySelector('.card-time'), date: el.querySelector('.card-date'),
      badge: el.querySelector('.badge'), diff: el.querySelector('.diff'), sun: el.querySelector('.sun-ico'),
    });
    frag.appendChild(el);
  });
  grid.appendChild(frag);
  tickCards();
}
function tickCards() {
  const date = nowDate();
  for (const ref of cardRefs.values()) {
    const { city } = ref;
    const timeStr = fmtTime(city.zone, date, true);
    if (ref.time.textContent !== timeStr) ref.time.textContent = timeStr;
    const dateStr = fmtDate(city.zone, date);
    if (ref.date.textContent !== dateStr) ref.date.textContent = dateStr;
    const off = offsetLabel(city.zone, date);
    if (ref.badge.textContent !== off) ref.badge.textContent = off;
    const diff = diffText(city.zone, date);
    if (ref.diff.textContent !== diff) ref.diff.textContent = diff;
    const st = solarState(city, date);
    if (!ref.el.classList.contains(st)) {
      ref.el.classList.remove('day', 'dusk', 'night');
      ref.el.classList.add(st);
      ref.sun.textContent = st === 'day' ? '☀️' : st === 'dusk' ? '🌇' : '🌙';
    }
  }
}
function toggleFav(zone) {
  if (state.favorites.includes(zone)) {
    state.favorites = state.favorites.filter(z => z !== zone);
    toast(t('favRemoved'));
  } else {
    state.favorites.push(zone);
    toast(t('favAdded'));
  }
  try { localStorage.setItem('aether_favs', JSON.stringify(state.favorites)); } catch {}
  renderCards(); drawMap();
  if (state.modalZone === zone) syncModalFav();
}
async function copyText(text, msg) {
  try { await navigator.clipboard.writeText(text); toast(msg || t('copied')); }
  catch {
    const ta = document.createElement('textarea');
    ta.value = text; document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); toast(msg || t('copied')); } catch {}
    ta.remove();
  }
}
function copyCityTime(city) {
  const date = nowDate();
  copyText(city.flag + ' ' + city.city + ', ' + city.country + ' — ' + fmtTime(city.zone, date, true) +
    ' · ' + fmtDate(city.zone, date) + ' (' + offsetLabel(city.zone, date) + ')');
}

/* ---------- Meeting planner ---------- */
function plannerCity(zone) { return byZone.get(zone) || DB[0]; }
function renderPlanner() {
  const grid = $('#plannerGrid');
  grid.innerHTML = '';
  const zones = state.planner.filter(z => byZone.has(z)).slice(0, 4);
  state.planner = zones;
  const base = new Date(); base.setMinutes(0, 0, 0);
  const startHour = base.getHours();
  // header: your local hours
  const head = document.createElement('div');
  head.className = 'planner-hours';
  head.innerHTML = '<span></span>' + Array.from({ length: 24 }, (_, i) =>
    '<span>' + digits(String((startHour + i) % 24).padStart(2, '0')) + '</span>').join('');
  grid.appendChild(head);
  const scores = new Array(24).fill(0);
  const rowsData = zones.map(zone => {
    const city = plannerCity(zone);
    const cells = [];
    for (let i = 0; i < 24; i++) {
      const when = new Date(base.getTime() + i * 3600000);
      const h = zoneParts(zone, when).h;
      const cls = h >= 9 && h < 17 ? 'work' : h >= 7 && h < 22 ? 'awake' : 'night';
      scores[i] += cls === 'work' ? 2 : cls === 'awake' ? 1 : -2;
      cells.push({ h, cls, when });
    }
    return { city, cells };
  });
  const best = scores.indexOf(Math.max(...scores));
  for (const { city, cells } of rowsData) {
    const row = document.createElement('div');
    row.className = 'planner-row';
    const label = document.createElement('div');
    label.className = 'planner-city';
    label.innerHTML = '<span></span><button class="rm" title="✕">✕</button>';
    label.querySelector('span').textContent = city.flag + ' ' + city.city;
    label.querySelector('.rm').addEventListener('click', () => {
      state.planner = state.planner.filter(z => z !== city.zone);
      store.set('planner', state.planner); renderPlanner();
    });
    row.appendChild(label);
    cells.forEach((cell, i) => {
      const el = document.createElement('div');
      el.className = 'pcell ' + cell.cls + (i === best ? ' best' : '') + (i === 0 ? ' current' : '');
      el.textContent = digits(String(cell.h).padStart(2, '0'));
      el.title = city.city + ' ' + fmtTime(city.zone, cell.when, false);
      el.addEventListener('click', () => {
        const target = new Date(base.getTime() + i * 3600000);
        setScrub(Math.round((target.getTime() - Date.now()) / 60000));
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
      row.appendChild(el);
    });
    grid.appendChild(row);
  }
  if (zones.length) {
    const bestWhen = new Date(base.getTime() + best * 3600000);
    $('#plannerBest').textContent = '✨ ' + t('bestOverlap') + ': ' + fmtTime(localZone, bestWhen, false) + ' (' + t('yourTime') + ')';
  } else $('#plannerBest').textContent = '';
}
function addToPlanner(zone) {
  if (state.planner.includes(zone)) { toast(t('alreadyPlanner')); return; }
  if (state.planner.length >= 4) { toast(t('plannerFull')); return; }
  state.planner.push(zone);
  store.set('planner', state.planner);
  renderPlanner(); toast(t('plannerAdded'));
}

/* ---------- City modal ---------- */
let modalCity = null;
function dstNote(zone, date) {
  const y = date.getFullYear();
  const jan = offsetMin(zone, new Date(Date.UTC(y, 0, 15)));
  const jul = offsetMin(zone, new Date(Date.UTC(y, 6, 15)));
  if (jan === jul) return t('dstNone');
  const cur = offsetMin(zone, date);
  return cur === Math.max(jan, jul) ? '🌞 ' + t('dstActive') : t('dstObserved');
}
function openModal(city) {
  modalCity = city;
  state.modalZone = city.zone;
  $('#mFlag').textContent = city.flag;
  $('#mCity').textContent = city.city;
  $('#mCountry').textContent = city.country + ' · ' + city.zone.replace(/_/g, ' ');
  syncModalFav();
  $('#cityOverlay').classList.remove('hidden');
  history.replaceState(null, '', '#city=' + encodeURIComponent(city.zone));
  tickModal();
}
function syncModalFav() {
  if (modalCity) $('#mFav').classList.toggle('on', state.favorites.includes(modalCity.zone));
}
function closeModal() {
  $('#cityOverlay').classList.add('hidden');
  state.modalZone = null; modalCity = null;
  if (location.hash.startsWith('#city=')) history.replaceState(null, '', location.pathname + location.search);
}
function tickModal() {
  if (!modalCity) return;
  const date = nowDate();
  const city = modalCity;
  $('#mTime').textContent = fmtTime(city.zone, date, true);
  $('#mDate').textContent = fmtDate(city.zone, date);
  $('#mJalali').textContent = fmtJalali(city.zone, date);
  const sun = sunTimes(city, date);
  if (sun.polar) {
    $('#mSunrise').textContent = sun.polar === 'day' ? '☀️' : '🌙';
    $('#mSunset').textContent = sun.polar === 'day' ? '☀️' : '🌙';
    $('#mDayLen').textContent = sun.polar === 'day' ? t('polarDay') : t('polarNight');
  } else {
    $('#mSunrise').textContent = fmtMinutes(sun.sunrise);
    $('#mSunset').textContent = fmtMinutes(sun.sunset);
    const dl = Math.round(sun.dayLength);
    $('#mDayLen').textContent = digits(Math.floor(dl / 60) + 'h ' + String(dl % 60).padStart(2, '0') + 'm');
  }
  $('#mNoon').textContent = fmtMinutes(sun.noon);
  $('#mOffset').textContent = offsetLabel(city.zone, date);
  $('#mDiff').textContent = diffText(city.zone, date);
  $('#mDst').textContent = dstNote(city.zone, date);
  const { lat, lon, exact } = coordsOf(city, date);
  $('#mCoords').textContent = '📍 ' + digits(Math.abs(lat).toFixed(2)) + '°' + (lat >= 0 ? 'N' : 'S') +
    ', ' + digits(Math.abs(lon).toFixed(2)) + '°' + (lon >= 0 ? 'E' : 'W') + (exact ? '' : ' · ' + t('estimated'));
  setAnalog($('#modalAnalog'), city.zone, date);
}

/* ---------- Scrubber ---------- */
function setScrub(min) {
  state.scrubMin = Math.max(-720, Math.min(720, Math.round(min / 15) * 15));
  $('#scrubRange').value = state.scrubMin;
  $('#scrubLabel').textContent = state.scrubMin === 0 ? '🟢 ' + t('now') : '⏳ ' + scrubText();
  renderHero(); tickCards(); tickModal(); drawMap();
}

/* ---------- Sound ---------- */
let audioCtx = null;
function beep(freq, dur, delay) {
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.type = 'sine'; o.frequency.value = freq || 880;
    const start = audioCtx.currentTime + (delay || 0);
    g.gain.setValueAtTime(0.0001, start);
    g.gain.exponentialRampToValueAtTime(0.35, start + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, start + (dur || 0.5));
    o.connect(g).connect(audioCtx.destination);
    o.start(start); o.stop(start + (dur || 0.5) + 0.05);
  } catch {}
}
function ring() { [880, 1174, 880, 1174].forEach((f, i) => beep(f, 0.45, i * 0.5)); }

/* ---------- Tools: stopwatch / timer / alarm ---------- */
const sw = { running: false, startAt: 0, elapsed: 0, laps: [], raf: 0 };
function swFormat(ms) {
  const cs = Math.floor(ms / 10) % 100, s = Math.floor(ms / 1000) % 60, m = Math.floor(ms / 60000);
  return digits(String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0') + '.' + String(cs).padStart(2, '0'));
}
function swTick() {
  if (!sw.running) return;
  $('#swDisplay').textContent = swFormat(sw.elapsed + performance.now() - sw.startAt);
  sw.raf = requestAnimationFrame(swTick);
}
const tm = { running: false, endAt: 0, remaining: 5 * 60000, raf: 0 };
function tmFormat(ms) {
  ms = Math.max(0, ms);
  const s = Math.ceil(ms / 1000);
  return digits(String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'));
}
function tmTick() {
  if (!tm.running) return;
  const left = tm.endAt - performance.now();
  $('#tmDisplay').textContent = tmFormat(left);
  if (left <= 0) {
    tm.running = false; tm.remaining = 0;
    $('#tmStart').textContent = t('start');
    ring(); toast(t('timerDone'));
    return;
  }
  tm.raf = requestAnimationFrame(tmTick);
}
function renderAlarms() {
  const list = $('#alList');
  list.innerHTML = '';
  state.alarms.forEach((al, i) => {
    const li = document.createElement('li');
    li.innerHTML = '<span class="al-time"></span><span class="al-label"></span>' +
      '<button class="switch" aria-label="toggle"></button><button class="al-del" aria-label="delete">🗑</button>';
    li.querySelector('.al-time').textContent = digits(al.time);
    li.querySelector('.al-label').textContent = al.label || t('alarm');
    const swEl = li.querySelector('.switch');
    swEl.classList.toggle('on', !!al.on);
    swEl.addEventListener('click', () => { al.on = !al.on; store.set('alarms', state.alarms); renderAlarms(); });
    li.querySelector('.al-del').addEventListener('click', () => {
      state.alarms.splice(i, 1); store.set('alarms', state.alarms); renderAlarms();
    });
    list.appendChild(li);
  });
}
let lastAlarmMinute = '';
function checkAlarms() {
  const d = new Date();
  const hhmm = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  if (hhmm === lastAlarmMinute) return;
  lastAlarmMinute = hhmm;
  for (const al of state.alarms) {
    if (al.on && al.time === hhmm) {
      ring();
      toast(t('alarmRing') + ' ' + digits(al.time) + (al.label ? ' — ' + al.label : ''));
    }
  }
}

/* ---------- i18n / theme / filters ---------- */
function applyLang() {
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === 'fa' ? 'rtl' : 'ltr';
  $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  $$('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  $('#langBtn').textContent = state.lang === 'fa' ? 'EN' : 'FA';
  $('#cityCount').textContent = digits(DB.length) + ' ' + t('cities');
  buildChips(); buildPlannerSelect();
  renderHero(); renderCards(); renderPlanner(); tickModal(); drawMap(); renderAlarms();
  $('#scrubLabel').textContent = state.scrubMin === 0 ? '🟢 ' + t('now') : '⏳ ' + scrubText();
  $('#swStart').textContent = sw.running ? t('pause') : t('start');
  $('#tmStart').textContent = tm.running ? t('pause') : t('start');
}
function applyTheme() {
  document.documentElement.dataset.theme = state.theme;
  $$('.swatch').forEach(s => s.classList.toggle('active', s.dataset.theme === state.theme));
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = state.theme === 'cream' ? '#f3ead9' : '#070b1a';
  drawMap();
}
const FILTERS = ['all', 'favorites', 'asia', 'europe', 'americas', 'africa', 'oceania', 'day', 'night'];
function buildChips() {
  const wrap = $('#filterChips');
  wrap.innerHTML = '';
  for (const f of FILTERS) {
    const b = document.createElement('button');
    b.className = 'fchip' + (state.filter === f ? ' active' : '');
    b.textContent = t(f === 'night' ? 'nightF' : f);
    b.addEventListener('click', () => { state.filter = f; buildChips(); renderCards(); });
    wrap.appendChild(b);
  }
}
function buildPlannerSelect() {
  const sel = $('#plannerSelect');
  sel.innerHTML = '';
  [...DB].sort((a, b) => a.city.localeCompare(b.city)).forEach(c => {
    const o = document.createElement('option');
    o.value = c.zone; o.textContent = c.flag + ' ' + c.city + ', ' + c.country;
    sel.appendChild(o);
  });
}

/* ---------- Events ---------- */
function bindEvents() {
  $('#search').addEventListener('input', (e) => { state.query = e.target.value.trim().toLowerCase(); renderCards(); });
  $('#fmtBtn').addEventListener('click', () => {
    state.is24 = !state.is24; store.set('is24', state.is24);
    $('#fmtBtn').textContent = state.is24 ? '24H' : '12H';
    renderHero(); tickCards(); tickModal(); renderPlanner();
  });
  $('#langBtn').addEventListener('click', () => {
    state.lang = state.lang === 'fa' ? 'en' : 'fa';
    store.set('lang', state.lang); applyLang();
  });
  const swWrap = $('#themeSwatches');
  THEMES.forEach(([name, grad]) => {
    const b = document.createElement('button');
    b.className = 'swatch'; b.dataset.theme = name; b.title = name; b.style.background = grad;
    b.setAttribute('aria-label', name);
    b.addEventListener('click', () => { state.theme = name; store.set('theme', name); applyTheme(); });
    swWrap.appendChild(b);
  });
  $('#sortSelect').value = state.sort;
  $('#sortSelect').addEventListener('change', (e) => { state.sort = e.target.value; store.set('sort', state.sort); renderCards(); });

  $('#scrubRange').addEventListener('input', (e) => setScrub(parseInt(e.target.value, 10)));
  $('#scrubReset').addEventListener('click', () => setScrub(0));
  $('#scrubMinus').addEventListener('click', () => setScrub(state.scrubMin - 60));
  $('#scrubPlus').addEventListener('click', () => setScrub(state.scrubMin + 60));

  $('#plannerAdd').addEventListener('click', () => addToPlanner($('#plannerSelect').value));
  $('#plannerFavs').addEventListener('click', () => {
    if (!state.favorites.length) { toast(t('favorites') + ': 0'); return; }
    state.planner = state.favorites.slice(0, 4);
    store.set('planner', state.planner); renderPlanner();
  });

  // map hover/click
  const canvas = $('#worldMap'), tip = $('#mapTip');
  const nearestDot = (e) => {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left, y = e.clientY - rect.top;
    let best = null, bestD = 18;
    for (const d of mapDots) {
      const dist = Math.hypot(d.x - x, d.y - y);
      if (dist < bestD) { bestD = dist; best = d; }
    }
    return best;
  };
  canvas.addEventListener('mousemove', (e) => {
    const d = nearestDot(e);
    if (d) {
      tip.textContent = d.city.flag + ' ' + d.city.city + ' · ' + fmtTime(d.city.zone, nowDate(), false);
      tip.style.left = d.x + 'px'; tip.style.top = d.y + 'px';
      tip.classList.remove('hidden');
      canvas.style.cursor = 'pointer';
    } else { tip.classList.add('hidden'); canvas.style.cursor = 'default'; }
  });
  canvas.addEventListener('mouseleave', () => tip.classList.add('hidden'));
  canvas.addEventListener('click', (e) => { const d = nearestDot(e); if (d) openModal(d.city); });

  // modal
  $$('[data-close]').forEach(b => b.addEventListener('click', () => {
    closeModal(); $('#toolsOverlay').classList.add('hidden');
  }));
  for (const id of ['#cityOverlay', '#toolsOverlay']) {
    $(id).addEventListener('click', (e) => {
      if (e.target === $(id)) { closeModal(); $('#toolsOverlay').classList.add('hidden'); }
    });
  }
  $('#mFav').addEventListener('click', () => { if (modalCity) toggleFav(modalCity.zone); });
  $('#mCopy').addEventListener('click', () => { if (modalCity) copyCityTime(modalCity); });
  $('#mShare').addEventListener('click', () => {
    if (modalCity) copyText(location.origin + location.pathname + '#city=' + encodeURIComponent(modalCity.zone), t('linkCopied'));
  });
  $('#mPlan').addEventListener('click', () => { if (modalCity) addToPlanner(modalCity.zone); });

  // tools
  $('#toolsBtn').addEventListener('click', () => $('#toolsOverlay').classList.remove('hidden'));
  $$('.tab').forEach(tab => tab.addEventListener('click', () => {
    $$('.tab').forEach(x => x.classList.toggle('active', x === tab));
    $$('.tab-panel').forEach(p => p.classList.toggle('active', p.id === 'panel-' + tab.dataset.tab));
  }));
  $('#swStart').addEventListener('click', () => {
    if (sw.running) {
      sw.elapsed += performance.now() - sw.startAt; sw.running = false;
      cancelAnimationFrame(sw.raf); $('#swStart').textContent = t('start');
    } else {
      sw.startAt = performance.now(); sw.running = true;
      $('#swStart').textContent = t('pause'); swTick();
    }
  });
  $('#swLap').addEventListener('click', () => {
    const cur = sw.elapsed + (sw.running ? performance.now() - sw.startAt : 0);
    if (!cur) return;
    sw.laps.unshift(cur);
    $('#swLaps').innerHTML = sw.laps.map((l, i) =>
      '<li><span>' + t('lapWord') + ' ' + digits(sw.laps.length - i) + '</span><b>' + swFormat(l) + '</b></li>').join('');
  });
  $('#swReset').addEventListener('click', () => {
    sw.running = false; sw.elapsed = 0; sw.laps = [];
    cancelAnimationFrame(sw.raf);
    $('#swDisplay').textContent = digits('00:00.00');
    $('#swLaps').innerHTML = ''; $('#swStart').textContent = t('start');
  });
  const presets = [1, 5, 10, 15, 25, 45];
  $('#tmPresets').innerHTML = presets.map(m =>
    '<button class="mini-btn" data-min="' + m + '">' + digits(m) + ' ' + t('minutes') + '</button>').join('');
  $$('#tmPresets .mini-btn').forEach(b => b.addEventListener('click', () => {
    tm.running = false; cancelAnimationFrame(tm.raf);
    tm.remaining = parseInt(b.dataset.min, 10) * 60000;
    $('#tmMinutes').value = b.dataset.min; $('#tmSeconds').value = 0;
    $('#tmDisplay').textContent = tmFormat(tm.remaining);
    $('#tmStart').textContent = t('start');
  }));
  $('#tmStart').addEventListener('click', () => {
    if (tm.running) {
      tm.remaining = Math.max(0, tm.endAt - performance.now());
      tm.running = false; cancelAnimationFrame(tm.raf);
      $('#tmStart').textContent = t('start'); return;
    }
    if (!tm.remaining) {
      tm.remaining = (parseInt($('#tmMinutes').value || '0', 10) * 60 + parseInt($('#tmSeconds').value || '0', 10)) * 1000;
    }
    if (!tm.remaining) return;
    tm.endAt = performance.now() + tm.remaining;
    tm.running = true; $('#tmStart').textContent = t('pause'); tmTick();
  });
  $('#tmPause').addEventListener('click', () => { if (tm.running) $('#tmStart').click(); });
  $('#tmReset').addEventListener('click', () => {
    tm.running = false; cancelAnimationFrame(tm.raf);
    tm.remaining = (parseInt($('#tmMinutes').value || '0', 10) * 60 + parseInt($('#tmSeconds').value || '0', 10)) * 1000;
    $('#tmDisplay').textContent = tmFormat(tm.remaining);
    $('#tmStart').textContent = t('start');
  });
  $('#alAdd').addEventListener('click', () => {
    const time = $('#alTime').value;
    if (!time) return;
    state.alarms.push({ time, label: $('#alLabel').value.trim(), on: true });
    state.alarms.sort((a, b) => a.time.localeCompare(b.time));
    store.set('alarms', state.alarms);
    $('#alLabel').value = '';
    renderAlarms(); toast(t('alarm') + ' ' + digits(time) + ' ✓');
  });

  // bottom nav
  $$('.bottom-nav button').forEach(b => b.addEventListener('click', () => {
    const nav = b.dataset.nav;
    if (nav === 'tools') { $('#toolsOverlay').classList.remove('hidden'); return; }
    const target = nav === 'top' ? $('.hero') : nav === 'map' ? $('.map-card') : nav === 'planner' ? $('.planner') : $('.cities');
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));

  // keyboard
  document.addEventListener('keydown', (e) => {
    const typing = /INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName);
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); $('#search').focus(); $('#search').select(); }
    else if (e.key === 'Escape') { closeModal(); $('#toolsOverlay').classList.add('hidden'); }
    else if (!typing && e.key === '/') { e.preventDefault(); $('#search').focus(); }
    else if (!typing && e.key.toLowerCase() === 't') {
      const idx = THEMES.findIndex(([n]) => n === state.theme);
      state.theme = THEMES[(idx + 1) % THEMES.length][0];
      store.set('theme', state.theme); applyTheme(); toast(t('theme') + ': ' + state.theme);
    }
    else if (!typing && e.key.toLowerCase() === 'l') $('#langBtn').click();
  });

  let resizeTimer;
  window.addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(drawMap, 150); });
}

/* ---------- Engine ---------- */
let lastMinute = -1;
function tick() {
  renderHero();
  tickCards();
  tickModal();
  checkAlarms();
  const m = new Date().getMinutes();
  if (m !== lastMinute) {
    lastMinute = m;
    drawMap();
    if (state.filter === 'day' || state.filter === 'night') renderCards();
    renderPlanner();
  }
}
function init() {
  bindEvents();
  $('#fmtBtn').textContent = state.is24 ? '24H' : '12H';
  applyTheme();
  applyLang();
  setScrub(0);
  // deep link #city=Zone
  if (location.hash.startsWith('#city=')) {
    const zone = decodeURIComponent(location.hash.slice(6));
    const city = byZone.get(zone);
    if (city) openModal(city);
  }
  const align = 1000 - (Date.now() % 1000);
  setTimeout(() => { tick(); setInterval(tick, 1000); }, align);
  tick();
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
}
document.addEventListener('DOMContentLoaded', init);
