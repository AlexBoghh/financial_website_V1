// Currency data for rate calculator

export interface Currency {
  code: string;
  name: string;
  symbol: string;
  country: string;
  flag: string; // Country code for flag (ISO 3166-1 alpha-2)
  popular?: boolean;
}

export const currencies: Currency[] = [
  // Popular currencies (shown first)
  { code: 'USD', name: 'US Dollar', symbol: '$', country: 'United States', flag: 'US', popular: true },
  { code: 'EUR', name: 'Euro', symbol: '€', country: 'Eurozone', flag: 'EU', popular: true },
  { code: 'GBP', name: 'British Pound', symbol: '£', country: 'United Kingdom', flag: 'GB', popular: true },
  { code: 'INR', name: 'Indian Rupee', symbol: '₹', country: 'India', flag: 'IN', popular: true },
  { code: 'PKR', name: 'Pakistani Rupee', symbol: '₨', country: 'Pakistan', flag: 'PK', popular: true },
  { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$', country: 'Canada', flag: 'CA', popular: true },
  { code: 'AUD', name: 'Australian Dollar', symbol: 'A$', country: 'Australia', flag: 'AU', popular: true },
  { code: 'JPY', name: 'Japanese Yen', symbol: '¥', country: 'Japan', flag: 'JP', popular: true },
  { code: 'CNY', name: 'Chinese Yuan', symbol: '¥', country: 'China', flag: 'CN', popular: true },
  { code: 'CHF', name: 'Swiss Franc', symbol: 'CHF', country: 'Switzerland', flag: 'CH', popular: true },

  // Other currencies (alphabetical)
  { code: 'AED', name: 'UAE Dirham', symbol: 'د.إ', country: 'United Arab Emirates', flag: 'AE' },
  { code: 'AFN', name: 'Afghan Afghani', symbol: '؋', country: 'Afghanistan', flag: 'AF' },
  { code: 'ALL', name: 'Albanian Lek', symbol: 'L', country: 'Albania', flag: 'AL' },
  { code: 'AMD', name: 'Armenian Dram', symbol: '֏', country: 'Armenia', flag: 'AM' },
  { code: 'ANG', name: 'Netherlands Antillean Guilder', symbol: 'ƒ', country: 'Netherlands Antilles', flag: 'AN' },
  { code: 'AOA', name: 'Angolan Kwanza', symbol: 'Kz', country: 'Angola', flag: 'AO' },
  { code: 'ARS', name: 'Argentine Peso', symbol: '$', country: 'Argentina', flag: 'AR' },
  { code: 'AWG', name: 'Aruban Florin', symbol: 'ƒ', country: 'Aruba', flag: 'AW' },
  { code: 'AZN', name: 'Azerbaijani Manat', symbol: '₼', country: 'Azerbaijan', flag: 'AZ' },
  { code: 'BAM', name: 'Bosnia-Herzegovina Convertible Mark', symbol: 'KM', country: 'Bosnia and Herzegovina', flag: 'BA' },
  { code: 'BBD', name: 'Barbadian Dollar', symbol: '$', country: 'Barbados', flag: 'BB' },
  { code: 'BDT', name: 'Bangladeshi Taka', symbol: '৳', country: 'Bangladesh', flag: 'BD' },
  { code: 'BGN', name: 'Bulgarian Lev', symbol: 'лв', country: 'Bulgaria', flag: 'BG' },
  { code: 'BHD', name: 'Bahraini Dinar', symbol: '.د.ب', country: 'Bahrain', flag: 'BH' },
  { code: 'BIF', name: 'Burundian Franc', symbol: 'FBu', country: 'Burundi', flag: 'BI' },
  { code: 'BMD', name: 'Bermudian Dollar', symbol: '$', country: 'Bermuda', flag: 'BM' },
  { code: 'BND', name: 'Brunei Dollar', symbol: '$', country: 'Brunei', flag: 'BN' },
  { code: 'BOB', name: 'Bolivian Boliviano', symbol: 'Bs.', country: 'Bolivia', flag: 'BO' },
  { code: 'BRL', name: 'Brazilian Real', symbol: 'R$', country: 'Brazil', flag: 'BR' },
  { code: 'BSD', name: 'Bahamian Dollar', symbol: '$', country: 'Bahamas', flag: 'BS' },
  { code: 'BTN', name: 'Bhutanese Ngultrum', symbol: 'Nu.', country: 'Bhutan', flag: 'BT' },
  { code: 'BWP', name: 'Botswanan Pula', symbol: 'P', country: 'Botswana', flag: 'BW' },
  { code: 'BYN', name: 'Belarusian Ruble', symbol: 'Br', country: 'Belarus', flag: 'BY' },
  { code: 'BZD', name: 'Belize Dollar', symbol: 'BZ$', country: 'Belize', flag: 'BZ' },
  { code: 'CDF', name: 'Congolese Franc', symbol: 'FC', country: 'Democratic Republic of the Congo', flag: 'CD' },
  { code: 'CLP', name: 'Chilean Peso', symbol: '$', country: 'Chile', flag: 'CL' },
  { code: 'COP', name: 'Colombian Peso', symbol: '$', country: 'Colombia', flag: 'CO' },
  { code: 'CRC', name: 'Costa Rican Colón', symbol: '₡', country: 'Costa Rica', flag: 'CR' },
  { code: 'CUP', name: 'Cuban Peso', symbol: '₱', country: 'Cuba', flag: 'CU' },
  { code: 'CVE', name: 'Cape Verdean Escudo', symbol: '$', country: 'Cape Verde', flag: 'CV' },
  { code: 'CZK', name: 'Czech Koruna', symbol: 'Kč', country: 'Czech Republic', flag: 'CZ' },
  { code: 'DJF', name: 'Djiboutian Franc', symbol: 'Fdj', country: 'Djibouti', flag: 'DJ' },
  { code: 'DKK', name: 'Danish Krone', symbol: 'kr', country: 'Denmark', flag: 'DK' },
  { code: 'DOP', name: 'Dominican Peso', symbol: 'RD$', country: 'Dominican Republic', flag: 'DO' },
  { code: 'DZD', name: 'Algerian Dinar', symbol: 'دج', country: 'Algeria', flag: 'DZ' },
  { code: 'EGP', name: 'Egyptian Pound', symbol: '£', country: 'Egypt', flag: 'EG' },
  { code: 'ERN', name: 'Eritrean Nakfa', symbol: 'Nfk', country: 'Eritrea', flag: 'ER' },
  { code: 'ETB', name: 'Ethiopian Birr', symbol: 'Br', country: 'Ethiopia', flag: 'ET' },
  { code: 'FJD', name: 'Fijian Dollar', symbol: '$', country: 'Fiji', flag: 'FJ' },
  { code: 'FKP', name: 'Falkland Islands Pound', symbol: '£', country: 'Falkland Islands', flag: 'FK' },
  { code: 'GEL', name: 'Georgian Lari', symbol: '₾', country: 'Georgia', flag: 'GE' },
  { code: 'GHS', name: 'Ghanaian Cedi', symbol: '₵', country: 'Ghana', flag: 'GH' },
  { code: 'GIP', name: 'Gibraltar Pound', symbol: '£', country: 'Gibraltar', flag: 'GI' },
  { code: 'GMD', name: 'Gambian Dalasi', symbol: 'D', country: 'Gambia', flag: 'GM' },
  { code: 'GNF', name: 'Guinean Franc', symbol: 'FG', country: 'Guinea', flag: 'GN' },
  { code: 'GTQ', name: 'Guatemalan Quetzal', symbol: 'Q', country: 'Guatemala', flag: 'GT' },
  { code: 'GYD', name: 'Guyanese Dollar', symbol: '$', country: 'Guyana', flag: 'GY' },
  { code: 'HKD', name: 'Hong Kong Dollar', symbol: 'HK$', country: 'Hong Kong', flag: 'HK' },
  { code: 'HNL', name: 'Honduran Lempira', symbol: 'L', country: 'Honduras', flag: 'HN' },
  { code: 'HRK', name: 'Croatian Kuna', symbol: 'kn', country: 'Croatia', flag: 'HR' },
  { code: 'HTG', name: 'Haitian Gourde', symbol: 'G', country: 'Haiti', flag: 'HT' },
  { code: 'HUF', name: 'Hungarian Forint', symbol: 'Ft', country: 'Hungary', flag: 'HU' },
  { code: 'IDR', name: 'Indonesian Rupiah', symbol: 'Rp', country: 'Indonesia', flag: 'ID' },
  { code: 'ILS', name: 'Israeli New Shekel', symbol: '₪', country: 'Israel', flag: 'IL' },
  { code: 'IQD', name: 'Iraqi Dinar', symbol: 'ع.د', country: 'Iraq', flag: 'IQ' },
  { code: 'IRR', name: 'Iranian Rial', symbol: '﷼', country: 'Iran', flag: 'IR' },
  { code: 'ISK', name: 'Icelandic Króna', symbol: 'kr', country: 'Iceland', flag: 'IS' },
  { code: 'JMD', name: 'Jamaican Dollar', symbol: 'J$', country: 'Jamaica', flag: 'JM' },
  { code: 'JOD', name: 'Jordanian Dinar', symbol: 'د.ا', country: 'Jordan', flag: 'JO' },
  { code: 'KES', name: 'Kenyan Shilling', symbol: 'KSh', country: 'Kenya', flag: 'KE' },
  { code: 'KGS', name: 'Kyrgyzstani Som', symbol: 'с', country: 'Kyrgyzstan', flag: 'KG' },
  { code: 'KHR', name: 'Cambodian Riel', symbol: '៛', country: 'Cambodia', flag: 'KH' },
  { code: 'KRW', name: 'South Korean Won', symbol: '₩', country: 'South Korea', flag: 'KR' },
  { code: 'KWD', name: 'Kuwaiti Dinar', symbol: 'د.ك', country: 'Kuwait', flag: 'KW' },
  { code: 'KYD', name: 'Cayman Islands Dollar', symbol: '$', country: 'Cayman Islands', flag: 'KY' },
  { code: 'KZT', name: 'Kazakhstani Tenge', symbol: '₸', country: 'Kazakhstan', flag: 'KZ' },
  { code: 'LAK', name: 'Laotian Kip', symbol: '₭', country: 'Laos', flag: 'LA' },
  { code: 'LBP', name: 'Lebanese Pound', symbol: 'ل.ل', country: 'Lebanon', flag: 'LB' },
  { code: 'LKR', name: 'Sri Lankan Rupee', symbol: 'Rs', country: 'Sri Lanka', flag: 'LK' },
  { code: 'LRD', name: 'Liberian Dollar', symbol: '$', country: 'Liberia', flag: 'LR' },
  { code: 'LSL', name: 'Lesotho Loti', symbol: 'L', country: 'Lesotho', flag: 'LS' },
  { code: 'LYD', name: 'Libyan Dinar', symbol: 'ل.د', country: 'Libya', flag: 'LY' },
  { code: 'MAD', name: 'Moroccan Dirham', symbol: 'د.م.', country: 'Morocco', flag: 'MA' },
  { code: 'MDL', name: 'Moldovan Leu', symbol: 'L', country: 'Moldova', flag: 'MD' },
  { code: 'MGA', name: 'Malagasy Ariary', symbol: 'Ar', country: 'Madagascar', flag: 'MG' },
  { code: 'MKD', name: 'Macedonian Denar', symbol: 'ден', country: 'North Macedonia', flag: 'MK' },
  { code: 'MMK', name: 'Myanmar Kyat', symbol: 'K', country: 'Myanmar', flag: 'MM' },
  { code: 'MNT', name: 'Mongolian Tugrik', symbol: '₮', country: 'Mongolia', flag: 'MN' },
  { code: 'MOP', name: 'Macanese Pataca', symbol: 'P', country: 'Macau', flag: 'MO' },
  { code: 'MRU', name: 'Mauritanian Ouguiya', symbol: 'UM', country: 'Mauritania', flag: 'MR' },
  { code: 'MUR', name: 'Mauritian Rupee', symbol: '₨', country: 'Mauritius', flag: 'MU' },
  { code: 'MVR', name: 'Maldivian Rufiyaa', symbol: 'Rf', country: 'Maldives', flag: 'MV' },
  { code: 'MWK', name: 'Malawian Kwacha', symbol: 'MK', country: 'Malawi', flag: 'MW' },
  { code: 'MXN', name: 'Mexican Peso', symbol: '$', country: 'Mexico', flag: 'MX' },
  { code: 'MYR', name: 'Malaysian Ringgit', symbol: 'RM', country: 'Malaysia', flag: 'MY' },
  { code: 'MZN', name: 'Mozambican Metical', symbol: 'MT', country: 'Mozambique', flag: 'MZ' },
  { code: 'NAD', name: 'Namibian Dollar', symbol: '$', country: 'Namibia', flag: 'NA' },
  { code: 'NGN', name: 'Nigerian Naira', symbol: '₦', country: 'Nigeria', flag: 'NG' },
  { code: 'NIO', name: 'Nicaraguan Córdoba', symbol: 'C$', country: 'Nicaragua', flag: 'NI' },
  { code: 'NOK', name: 'Norwegian Krone', symbol: 'kr', country: 'Norway', flag: 'NO' },
  { code: 'NPR', name: 'Nepalese Rupee', symbol: '₨', country: 'Nepal', flag: 'NP' },
  { code: 'NZD', name: 'New Zealand Dollar', symbol: 'NZ$', country: 'New Zealand', flag: 'NZ' },
  { code: 'OMR', name: 'Omani Rial', symbol: 'ر.ع.', country: 'Oman', flag: 'OM' },
  { code: 'PAB', name: 'Panamanian Balboa', symbol: 'B/.', country: 'Panama', flag: 'PA' },
  { code: 'PEN', name: 'Peruvian Sol', symbol: 'S/', country: 'Peru', flag: 'PE' },
  { code: 'PGK', name: 'Papua New Guinean Kina', symbol: 'K', country: 'Papua New Guinea', flag: 'PG' },
  { code: 'PHP', name: 'Philippine Peso', symbol: '₱', country: 'Philippines', flag: 'PH' },
  { code: 'PLN', name: 'Polish Zloty', symbol: 'zł', country: 'Poland', flag: 'PL' },
  { code: 'PYG', name: 'Paraguayan Guarani', symbol: '₲', country: 'Paraguay', flag: 'PY' },
  { code: 'QAR', name: 'Qatari Rial', symbol: 'ر.ق', country: 'Qatar', flag: 'QA' },
  { code: 'RON', name: 'Romanian Leu', symbol: 'lei', country: 'Romania', flag: 'RO' },
  { code: 'RSD', name: 'Serbian Dinar', symbol: 'дин.', country: 'Serbia', flag: 'RS' },
  { code: 'RUB', name: 'Russian Ruble', symbol: '₽', country: 'Russia', flag: 'RU' },
  { code: 'RWF', name: 'Rwandan Franc', symbol: 'FRw', country: 'Rwanda', flag: 'RW' },
  { code: 'SAR', name: 'Saudi Riyal', symbol: 'ر.س', country: 'Saudi Arabia', flag: 'SA' },
  { code: 'SBD', name: 'Solomon Islands Dollar', symbol: '$', country: 'Solomon Islands', flag: 'SB' },
  { code: 'SCR', name: 'Seychellois Rupee', symbol: '₨', country: 'Seychelles', flag: 'SC' },
  { code: 'SDG', name: 'Sudanese Pound', symbol: 'ج.س.', country: 'Sudan', flag: 'SD' },
  { code: 'SEK', name: 'Swedish Krona', symbol: 'kr', country: 'Sweden', flag: 'SE' },
  { code: 'SGD', name: 'Singapore Dollar', symbol: 'S$', country: 'Singapore', flag: 'SG' },
  { code: 'SHP', name: 'Saint Helena Pound', symbol: '£', country: 'Saint Helena', flag: 'SH' },
  { code: 'SLL', name: 'Sierra Leonean Leone', symbol: 'Le', country: 'Sierra Leone', flag: 'SL' },
  { code: 'SOS', name: 'Somali Shilling', symbol: 'Sh', country: 'Somalia', flag: 'SO' },
  { code: 'SRD', name: 'Surinamese Dollar', symbol: '$', country: 'Suriname', flag: 'SR' },
  { code: 'SSP', name: 'South Sudanese Pound', symbol: '£', country: 'South Sudan', flag: 'SS' },
  { code: 'STN', name: 'São Tomé and Príncipe Dobra', symbol: 'Db', country: 'São Tomé and Príncipe', flag: 'ST' },
  { code: 'SYP', name: 'Syrian Pound', symbol: '£', country: 'Syria', flag: 'SY' },
  { code: 'SZL', name: 'Swazi Lilangeni', symbol: 'L', country: 'Eswatini', flag: 'SZ' },
  { code: 'THB', name: 'Thai Baht', symbol: '฿', country: 'Thailand', flag: 'TH' },
  { code: 'TJS', name: 'Tajikistani Somoni', symbol: 'ЅМ', country: 'Tajikistan', flag: 'TJ' },
  { code: 'TMT', name: 'Turkmenistan Manat', symbol: 'm', country: 'Turkmenistan', flag: 'TM' },
  { code: 'TND', name: 'Tunisian Dinar', symbol: 'د.ت', country: 'Tunisia', flag: 'TN' },
  { code: 'TOP', name: 'Tongan Paʻanga', symbol: 'T$', country: 'Tonga', flag: 'TO' },
  { code: 'TRY', name: 'Turkish Lira', symbol: '₺', country: 'Turkey', flag: 'TR' },
  { code: 'TTD', name: 'Trinidad and Tobago Dollar', symbol: 'TT$', country: 'Trinidad and Tobago', flag: 'TT' },
  { code: 'TWD', name: 'New Taiwan Dollar', symbol: 'NT$', country: 'Taiwan', flag: 'TW' },
  { code: 'TZS', name: 'Tanzanian Shilling', symbol: 'TSh', country: 'Tanzania', flag: 'TZ' },
  { code: 'UAH', name: 'Ukrainian Hryvnia', symbol: '₴', country: 'Ukraine', flag: 'UA' },
  { code: 'UGX', name: 'Ugandan Shilling', symbol: 'USh', country: 'Uganda', flag: 'UG' },
  { code: 'UYU', name: 'Uruguayan Peso', symbol: '$U', country: 'Uruguay', flag: 'UY' },
  { code: 'UZS', name: 'Uzbekistani Som', symbol: 'so\'m', country: 'Uzbekistan', flag: 'UZ' },
  { code: 'VES', name: 'Venezuelan Bolívar', symbol: 'Bs.S.', country: 'Venezuela', flag: 'VE' },
  { code: 'VND', name: 'Vietnamese Dong', symbol: '₫', country: 'Vietnam', flag: 'VN' },
  { code: 'VUV', name: 'Vanuatu Vatu', symbol: 'VT', country: 'Vanuatu', flag: 'VU' },
  { code: 'WST', name: 'Samoan Tala', symbol: 'T', country: 'Samoa', flag: 'WS' },
  { code: 'XAF', name: 'Central African CFA Franc', symbol: 'FCFA', country: 'Central Africa', flag: 'CM' },
  { code: 'XCD', name: 'East Caribbean Dollar', symbol: '$', country: 'Eastern Caribbean', flag: 'AG' },
  { code: 'XOF', name: 'West African CFA Franc', symbol: 'CFA', country: 'West Africa', flag: 'SN' },
  { code: 'XPF', name: 'CFP Franc', symbol: '₣', country: 'French Pacific', flag: 'PF' },
  { code: 'YER', name: 'Yemeni Rial', symbol: '﷼', country: 'Yemen', flag: 'YE' },
  { code: 'ZAR', name: 'South African Rand', symbol: 'R', country: 'South Africa', flag: 'ZA' },
  { code: 'ZMW', name: 'Zambian Kwacha', symbol: 'ZK', country: 'Zambia', flag: 'ZM' },
  { code: 'ZWL', name: 'Zimbabwean Dollar', symbol: '$', country: 'Zimbabwe', flag: 'ZW' },
];

// Helper functions
export function getCurrencyByCode(code: string): Currency | undefined {
  return currencies.find((c) => c.code === code);
}

export function getPopularCurrencies(): Currency[] {
  return currencies.filter((c) => c.popular);
}

export function searchCurrencies(query: string): Currency[] {
  const lowerQuery = query.toLowerCase();
  return currencies.filter(
    (c) =>
      c.code.toLowerCase().includes(lowerQuery) ||
      c.name.toLowerCase().includes(lowerQuery) ||
      c.country.toLowerCase().includes(lowerQuery)
  );
}

export function formatAmount(amount: number, currencyCode: string): string {
  const currency = getCurrencyByCode(currencyCode);
  if (!currency) return amount.toFixed(2);

  return `${currency.symbol}${amount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}
