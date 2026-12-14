export const currencyCodes = [
  'EUR',
  'USD',
  'GBP',
  'CHF',
  'JPY',
  'CAD',
  'AUD',
  'SEK',
  'NOK',
  'DKK',
  'PLN',
  'HUF',
  'CZK',
  'ILS',
  'CNY',
  'INR',
  'SGD',
  'HKD',
  'TRY',
  'ZAR',
  'MXN',
  'BRL',
  'NZD',
  'AED',
  'KRW',
  'THB',
  'SAR',
  'RON',
  'BGN',
  'ISK',
];

export const fallbackRates = {
  EUR: 1,
  USD: 1.08,
  GBP: 0.85,
  CHF: 0.95,
  JPY: 163.5,
  CAD: 1.47,
  AUD: 1.62,
  SEK: 11.2,
  NOK: 11.4,
  DKK: 7.46,
  PLN: 4.3,
  HUF: 390,
  CZK: 25.2,
  ILS: 3.95,
  CNY: 7.8,
  INR: 90,
  SGD: 1.45,
  HKD: 8.45,
  TRY: 35,
  ZAR: 20.2,
  MXN: 18.5,
  BRL: 5.35,
  NZD: 1.76,
  AED: 3.97,
  KRW: 1450,
  THB: 39,
  SAR: 4.05,
  RON: 4.97,
  BGN: 1.96,
  ISK: 150,
};

export const formatEuro = (amount) =>
  new Intl.NumberFormat('de-DE', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number.isFinite(amount) ? amount : 0);

export const formatCurrencyAmount = (amount, currency) =>
  new Intl.NumberFormat('en-DE', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number.isFinite(amount) ? amount : 0);

export const convertCurrency = ({ amount, fromCurrency, toCurrency, rates }) => {
  const parsedAmount = Number(amount);
  if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
    return { error: 'Enter an amount greater than zero.' };
  }

  const fromRate = fromCurrency === 'EUR' ? 1 : rates[fromCurrency];
  const toRate = toCurrency === 'EUR' ? 1 : rates[toCurrency];

  if (!fromRate || !toRate) {
    return { error: 'Selected currency pair is not supported.' };
  }

  const amountInEur = fromCurrency === 'EUR' ? parsedAmount : parsedAmount / fromRate;
  const converted = toCurrency === 'EUR' ? amountInEur : amountInEur * toRate;

  return {
    converted,
    rate: converted / parsedAmount,
  };
};
