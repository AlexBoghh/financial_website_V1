// Exchange Rate API Integration
// Using ExchangeRate-API (free tier)

export interface ExchangeRateResponse {
  base: string;
  rates: Record<string, number>;
  date: string;
  time_last_updated: number;
}

export interface FeeCalculation {
  transferFee: number;
  exchangeMarkup: number;
  totalFee: number;
  totalCost: number;
}

export interface DeliveryEstimate {
  min: number;
  max: number;
  unit: 'minutes' | 'hours' | 'days';
}

// Cache for exchange rates (5 minutes)
const rateCache = new Map<string, { data: ExchangeRateResponse; timestamp: number }>();
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

/**
 * Fetch live exchange rates from API
 */
export async function fetchExchangeRate(baseCurrency: string): Promise<ExchangeRateResponse> {
  // Check cache first
  const cached = rateCache.get(baseCurrency);
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    return cached.data;
  }

  try {
    const response = await fetch(
      `https://api.exchangerate-api.com/v4/latest/${baseCurrency}`
    );

    if (!response.ok) {
      throw new Error('Failed to fetch exchange rate');
    }

    const data: ExchangeRateResponse = await response.json();

    // Cache the result
    rateCache.set(baseCurrency, { data, timestamp: Date.now() });

    return data;
  } catch (error) {
    console.error('Error fetching exchange rate:', error);

    // Fallback rates if API fails
    return getFallbackRates(baseCurrency);
  }
}

/**
 * Get exchange rate between two currencies
 */
export async function getExchangeRate(from: string, to: string): Promise<number> {
  const data = await fetchExchangeRate(from);
  return data.rates[to] || 1;
}

/**
 * Calculate transfer fees based on amount and payment method
 */
export function calculateFees(
  amount: number,
  paymentMethod: 'bank' | 'card' | 'mobile_wallet' | 'cash',
  deliveryMethod: 'bank_deposit' | 'cash_pickup' | 'mobile_money'
): FeeCalculation {
  let transferFee = 0;
  let exchangeMarkup = 0;

  // Base transfer fees by payment method
  switch (paymentMethod) {
    case 'bank':
      transferFee = Math.max(0, amount * 0.005); // 0.5%, min $0
      exchangeMarkup = 0; // No markup for bank
      break;
    case 'card':
      transferFee = Math.max(2.99, amount * 0.03); // 3%, min $2.99
      exchangeMarkup = amount * 0.01; // 1% markup
      break;
    case 'mobile_wallet':
      transferFee = Math.max(1.99, amount * 0.02); // 2%, min $1.99
      exchangeMarkup = amount * 0.005; // 0.5% markup
      break;
    case 'cash':
      transferFee = Math.max(5, amount * 0.015); // 1.5%, min $5
      exchangeMarkup = amount * 0.01; // 1% markup
      break;
  }

  // Additional fee for cash pickup delivery
  if (deliveryMethod === 'cash_pickup') {
    transferFee += 2.5;
  }

  const totalFee = transferFee + exchangeMarkup;
  const totalCost = amount + totalFee;

  return {
    transferFee: Number(transferFee.toFixed(2)),
    exchangeMarkup: Number(exchangeMarkup.toFixed(2)),
    totalFee: Number(totalFee.toFixed(2)),
    totalCost: Number(totalCost.toFixed(2)),
  };
}

/**
 * Get delivery time estimate based on method and country
 */
export function getDeliveryTime(
  deliveryMethod: 'bank_deposit' | 'cash_pickup' | 'mobile_money',
  destinationCountry: string
): DeliveryEstimate {
  // Simplified logic - in production, this would be more complex
  switch (deliveryMethod) {
    case 'bank_deposit':
      // Bank deposits typically take 1-3 business days
      return { min: 1, max: 3, unit: 'days' };

    case 'cash_pickup':
      // Cash pickup is usually instant to a few hours
      return { min: 5, max: 30, unit: 'minutes' };

    case 'mobile_money':
      // Mobile money is typically instant
      return { min: 1, max: 5, unit: 'minutes' };

    default:
      return { min: 1, max: 3, unit: 'days' };
  }
}

/**
 * Format delivery time for display
 */
export function formatDeliveryTime(estimate: DeliveryEstimate): string {
  if (estimate.min === estimate.max) {
    return `${estimate.min} ${estimate.unit}`;
  }
  return `${estimate.min}-${estimate.max} ${estimate.unit}`;
}

/**
 * Fallback exchange rates if API fails
 */
function getFallbackRates(baseCurrency: string): ExchangeRateResponse {
  // Simplified fallback rates for major currencies
  const fallbackRates: Record<string, Record<string, number>> = {
    USD: {
      EUR: 0.92,
      GBP: 0.79,
      JPY: 149.5,
      CAD: 1.36,
      AUD: 1.52,
      CHF: 0.88,
      CNY: 7.24,
      INR: 83.12,
      PKR: 278.5,
      MXN: 17.1,
      PHP: 55.8,
      NGN: 1565,
    },
    EUR: {
      USD: 1.09,
      GBP: 0.86,
      JPY: 162.5,
      // ... add more as needed
    },
    GBP: {
      USD: 1.27,
      EUR: 1.16,
      JPY: 189.3,
      // ... add more as needed
    },
  };

  const rates = fallbackRates[baseCurrency] || { USD: 1 };

  return {
    base: baseCurrency,
    rates,
    date: new Date().toISOString().split('T')[0],
    time_last_updated: Date.now() / 1000,
  };
}
