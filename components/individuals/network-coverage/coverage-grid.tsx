"use client";

import { useState } from "react";
import * as Flags from 'country-flag-icons/react/3x2';
import { Search, Building2, User } from "lucide-react";

// Map country names to ISO codes
const countryMapping: Record<string, string> = {
  "Australia": "AU",
  "Canada": "CA",
  "United Kingdom": "GB",
  "Japan": "JP",
  "New Zealand": "NZ",
  "United States": "US",
  "Andorra": "AD",
  "Austria": "AT",
  "Belgium": "BE",
  "Bulgaria": "BG",
  "Croatia": "HR",
  "Cyprus": "CY",
  "Czech Republic": "CZ",
  "Denmark": "DK",
  "Estonia": "EE",
  "Finland": "FI",
  "France": "FR",
  "French Guiana": "GF",
  "Germany": "DE",
  "Greece": "GR",
  "Guadeloupe": "GP",
  "Holy See (Vatican City State)": "VA",
  "Hungary": "HU",
  "Iceland": "IS",
  "Ireland": "IE",
  "Italy": "IT",
  "Kosovo": "XK",
  "Latvia": "LV",
  "Liechtenstein": "LI",
  "Lithuania": "LT",
  "Luxembourg": "LU",
  "Malta": "MT",
  "Martinique": "MQ",
  "Mayotte": "YT",
  "Monaco": "MC",
  "Montenegro": "ME",
  "Netherlands": "NL",
  "Norway": "NO",
  "Poland": "PL",
  "Portugal": "PT",
  "Reunion": "RE",
  "Romania": "RO",
  "San Marino": "SM",
  "Slovakia": "SK",
  "Slovenia": "SI",
  "Spain": "ES",
  "St Pierre et Miquelon": "PM",
  "Sweden": "SE",
  "Switzerland": "CH",
  "United Arab Emirates": "AE",
  "Afghanistan": "AF",
  "Albania": "AL",
  "Armenia": "AM",
  "Antilles Netherlands": "AN",
  "Angola": "AO",
  "Argentina": "AR",
  "Aruba": "AW",
  "Azerbaijan": "AZ",
  "Bosnia and Herzegovina": "BA",
  "Barbados": "BB",
  "Bangladesh": "BD",
  "Bahrain": "BH",
  "Burundi": "BI",
  "Bermuda": "BM",
  "Brunei": "BN",
  "Bolivia": "BO",
  "Brazil": "BR",
  "Bahamas": "BS",
  "Bhutan": "BT",
  "Botswana": "BW",
  "Belize": "BZ",
  "Congo (Democratic Republic)": "CD",
  "Chile": "CL",
  "China": "CN",
  "Colombia": "CO",
  "Costa Rica": "CR",
  "Cape Verde": "CV",
  "Djibouti": "DJ",
  "Dominican Republic": "DO",
  "Algeria": "DZ",
  "Egypt": "EG",
  "Eritrea": "ER",
  "Ethiopia": "ET",
  "Fiji": "FJ",
  "Falkland Islands": "FK",
  "Georgia": "GE",
  "Ghana": "GH",
  "Gibraltar": "GI",
  "Gambia": "GM",
  "Guinea": "GN",
  "Guatemala": "GT",
  "Guyana": "GY",
  "Hong Kong": "HK",
  "Honduras": "HN",
  "Haiti": "HT",
  "Indonesia": "ID",
  "Lebanon": "LB",
  "Sri Lanka": "LK",
  "Liberia": "LR",
  "Lesotho": "LS",
  "Libya": "LY",
  "Morocco": "MA",
  "Moldova": "MD",
  "Madagascar": "MG",
  "Macedonia": "MK",
  "Myanmar": "MM",
  "Mongolia": "MN",
  "Macau": "MO",
  "Mauritania": "MR",
  "Mauritius": "MU",
  "Mexico": "MX",
  "Malaysia": "MY",
  "Mozambique": "MZ",
  "Namibia": "NA",
  "Nigeria": "NG",
  "Nicaragua": "NI",
  "Nepal": "NP",
  "Oman": "OM",
  "Panama": "PA",
  "Peru": "PE",
  "Papua New Guinea": "PG",
  "Philippines": "PH",
  "Pakistan": "PK",
  "Paraguay": "PY",
  "Qatar": "QA",
  "Serbia": "RS",
  "Rwanda": "RW",
  "Saudi Arabia": "SA",
  "Solomon Islands": "SB",
  "Seychelles": "SC",
  "Singapore": "SG",
  "Saint Helena": "SH",
  "Sierra Leone": "SL",
  "Suriname": "SR",
  "South Sudan": "SS",
  "Sao Tome and Principe": "ST",
  "El Salvador": "SV",
  "Eswatini": "SZ",
  "Thailand": "TH",
  "Tajikistan": "TJ",
  "Turkmenistan": "TM",
  "Tunisia": "TN",
  "Tonga": "TO",
  "Turkey": "TR",
  "Trinidad and Tobago": "TT",
  "Taiwan": "TW",
  "Tanzania": "TZ",
  "Uganda": "UG",
  "Uruguay": "UY",
  "Uzbekistan": "UZ",
  "Vietnam": "VN",
  "Vanuatu": "VU",
  "Samoa": "WS",
  "Cameroon": "CM",
  "Central African Republic": "CF",
  "Chad": "TD",
  "Equatorial Guinea": "GQ",
  "Gabon": "GA",
  "Republic of the Congo": "CG",
  "Anguilla": "AI",
  "Antigua and Barbuda": "AG",
  "Dominica": "DM",
  "Grenada": "GD",
  "Montserrat": "MS",
  "Saint Kitts and Nevis": "KN",
  "Saint Lucia": "LC",
  "Saint Vincent and Grenadines": "VC",
  "Benin": "BJ",
  "Burkina Faso": "BF",
  "Guinea Bissau": "GW",
  "Ivory Coast": "CI",
  "Mali": "ML",
  "Niger": "NE",
  "Senegal": "SN",
  "Togo": "TG",
  "French Polynesia": "PF",
  "New Caledonia": "NC",
  "Yemen": "YE",
  "South Africa": "ZA",
  "Zambia": "ZM"
};

const allCountries = Object.keys(countryMapping).sort();

export default function CoverageGrid() {
  const [activeTab, setActiveTab] = useState<"personal" | "business">("personal");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCountries = allCountries.filter(country =>
    country.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        {/* Tabs */}
        <div className="max-w-7xl mx-auto mb-12">
          <div className="flex items-center justify-center gap-4 mb-8">
            <button
              onClick={() => setActiveTab("personal")}
              className={`flex items-center gap-2 px-8 py-4 rounded-xl font-semibold transition-all ${
                activeTab === "personal"
                  ? "bg-gradient-to-r from-[#AE0059] to-[#FB9D0C] text-white shadow-lg"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              <User className="w-5 h-5" />
              Personal
            </button>
            <button
              onClick={() => setActiveTab("business")}
              className={`flex items-center gap-2 px-8 py-4 rounded-xl font-semibold transition-all ${
                activeTab === "business"
                  ? "bg-gradient-to-r from-[#AE0059] to-[#FB9D0C] text-white shadow-lg"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              <Building2 className="w-5 h-5" />
              Business
            </button>
          </div>

          {/* Description */}
          <div className="text-center max-w-4xl mx-auto mb-12">
            {activeTab === "personal" ? (
              <p className="text-lg text-gray-600 leading-relaxed">
                Our extensive network empowers you to connect and transact globally with ease. Send and receive funds across 120+ countries and in over 120+ currencies, opening up a world of possibilities for personal transfers, supporting loved ones abroad, and managing your international finances.
              </p>
            ) : (
              <p className="text-lg text-gray-600 leading-relaxed">
                Expand your global reach with our powerful network coverage. Seamlessly send payouts to staff, customers, and partners in 120+ countries and over 120+ currencies, streamlining your international operations and enhancing satisfaction.
              </p>
            )}
          </div>

          {/* Search */}
          <div className="max-w-md mx-auto mb-12">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search countries..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#AE0059] focus:outline-none transition-colors text-gray-900 placeholder-gray-400 bg-white"
              />
            </div>
            <div className="text-center mt-3 text-sm text-gray-600">
              Showing {filteredCountries.length} of {allCountries.length} countries
            </div>
          </div>

          {/* Countries Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
            {filteredCountries.map((country) => {
              const code = countryMapping[country];
              const FlagComponent = Flags[code as keyof typeof Flags];

              return (
                <div
                  key={country}
                  className="group relative flex flex-col items-center gap-2 px-3 py-4 bg-white rounded-xl border-2 border-gray-200 hover:border-[#AE0059] hover:shadow-lg transition-all cursor-pointer"
                >
                  <div className="w-12 h-8 rounded overflow-hidden shadow-sm group-hover:scale-110 transition-transform flex items-center justify-center">
                    {FlagComponent && <FlagComponent className="w-full h-full block" style={{ display: 'block' }} />}
                  </div>
                  <span className="text-gray-900 font-semibold text-xs text-center leading-tight">
                    {country}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Empty State */}
          {filteredCountries.length === 0 && (
            <div className="text-center py-16">
              <p className="text-gray-500 text-lg">No countries found matching "{searchQuery}"</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
