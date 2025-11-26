"use client";

import { useState, useEffect } from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import ReactCountryFlag from "react-country-flag";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  getExchangeRate,
  calculateFees,
  type FeeCalculation,
} from "@/lib/exchange-rate-api";
import {
  currencies,
  getCurrencyByCode,
  type Currency,
} from "@/lib/currency-data";

type PaymentMethod = "bank" | "card" | "mobile_wallet" | "cash";

const paymentMethods = [
  { id: "bank" as PaymentMethod, name: "Bank", time: "1-3 days" },
  { id: "card" as PaymentMethod, name: "Card", time: "24 hours" },
  { id: "mobile_wallet" as PaymentMethod, name: "Wallet", time: "Instant" },
  { id: "cash" as PaymentMethod, name: "Cash", time: "30 min" },
];

const quickAmounts = [100, 500, 1000, 5000];

export default function CalculatorWidget() {
  const [sendAmount, setSendAmount] = useState<string>("1000");
  const [receiveAmount, setReceiveAmount] = useState<string>("920.00");
  const [fromCurrency, setFromCurrency] = useState<Currency>(getCurrencyByCode("USD")!);
  const [toCurrency, setToCurrency] = useState<Currency>(getCurrencyByCode("EUR")!);
  const [exchangeRate, setExchangeRate] = useState<number>(0.92);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("bank");
  const [fees, setFees] = useState<FeeCalculation | null>(null);
  const [loading, setLoading] = useState(false);
  const [showFromDropdown, setShowFromDropdown] = useState(false);
  const [showToDropdown, setShowToDropdown] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchRate();
    }, 500);
    return () => clearTimeout(timer);
  }, [fromCurrency, toCurrency]);

  useEffect(() => {
    calculateReceiveAmount();
  }, [sendAmount, exchangeRate, paymentMethod]);

  const fetchRate = async () => {
    setLoading(true);
    try {
      const rate = await getExchangeRate(fromCurrency.code, toCurrency.code);
      setExchangeRate(rate);
    } catch (error) {
      console.error("Error fetching rate:", error);
    } finally {
      setLoading(false);
    }
  };

  const calculateReceiveAmount = () => {
    const amount = parseFloat(sendAmount) || 0;
    const feeCalc = calculateFees(amount, paymentMethod, "bank_deposit");
    setFees(feeCalc);
    const amountAfterFees = amount - feeCalc.totalFee;
    const received = amountAfterFees * exchangeRate;
    setReceiveAmount(received.toFixed(2));
  };

  const formatNumber = (num: string) => {
    const parts = num.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  };

  const handleSendAmountChange = (value: string) => {
    const cleanValue = value.replace(/,/g, '');
    if (/^\d*\.?\d*$/.test(cleanValue)) {
      setSendAmount(cleanValue);
    }
  };

  const handleQuickAmount = (amount: number) => {
    setSendAmount(amount.toString());
  };

  const handleSwapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
    setSendAmount(receiveAmount);
    setExchangeRate(1 / exchangeRate);
  };

  const popularCurrencies = currencies.filter(c => c.popular);

  return (
    <div className="w-full max-w-full sm:max-w-md mx-auto lg:ml-auto lg:mr-0">
      <div className="bg-white border border-gray-900/10 shadow-xl">

        {/* Main Calculator */}
        <div className="p-4 sm:p-6">

          {/* Quick Amount Buttons */}
          <div className="flex gap-2 mb-4">
            {quickAmounts.map((amount) => (
              <button
                key={amount}
                onClick={() => handleQuickAmount(amount)}
                className={cn(
                  "flex-1 px-2 py-1.5 text-xs font-medium rounded border transition-all",
                  sendAmount === amount.toString()
                    ? "border-[#AE0059] bg-[#AE0059] text-white"
                    : "border-gray-200 text-gray-600 hover:border-gray-400"
                )}
              >
                {fromCurrency.symbol}{amount}
              </button>
            ))}
          </div>

          {/* Send Amount */}
          <div className="mb-6">
            <div className="flex items-baseline justify-between mb-2">
              <span className="text-xs uppercase tracking-wider text-gray-500 font-medium">You send</span>
              <div className="relative">
                <button
                  onClick={() => setShowFromDropdown(!showFromDropdown)}
                  className="flex items-center gap-2 px-3 py-1 hover:bg-gray-50 transition-colors group"
                >
                  <ReactCountryFlag countryCode={fromCurrency.flag} svg style={{ width: '1.2em', height: '1.2em' }} />
                  <span className="text-sm font-semibold text-gray-900">{fromCurrency.code}</span>
                </button>

                {showFromDropdown && (
                  <div className="absolute right-0 top-full mt-2 w-64 bg-white border border-gray-900/10 shadow-xl z-50 max-h-72 overflow-auto scrollbar-hide">
                    {popularCurrencies.map((currency) => (
                      <button
                        key={currency.code}
                        onClick={() => {
                          setFromCurrency(currency);
                          setShowFromDropdown(false);
                        }}
                        className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-0"
                      >
                        <ReactCountryFlag countryCode={currency.flag} svg style={{ width: '1.2em', height: '1.2em' }} />
                        <span className="font-medium text-gray-900">{currency.code}</span>
                        <span className="text-xs text-gray-500 ml-auto">{currency.name}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <input
              type="text"
              value={formatNumber(sendAmount)}
              onChange={(e) => handleSendAmountChange(e.target.value)}
              className="w-full text-2xl sm:text-4xl font-bold tracking-tight text-gray-900 bg-transparent border-0 border-b-2 border-gray-200 pb-2 focus:outline-none focus:border-[#AE0059] transition-colors"
              placeholder="1,000"
              style={{ fontVariantNumeric: 'tabular-nums' }}
            />
          </div>

          {/* Receive Amount */}
          <div className="mt-6">
            <div className="flex items-baseline justify-between mb-2">
              <span className="text-xs uppercase tracking-wider text-gray-500 font-medium">Recipient gets</span>
              <div className="relative">
                <button
                  onClick={() => setShowToDropdown(!showToDropdown)}
                  className="flex items-center gap-2 px-3 py-1 hover:bg-gray-50 transition-colors group"
                >
                  <ReactCountryFlag countryCode={toCurrency.flag} svg style={{ width: '1.2em', height: '1.2em' }} />
                  <span className="text-sm font-semibold text-gray-900">{toCurrency.code}</span>
                </button>

                {showToDropdown && (
                  <div className="absolute right-0 top-full mt-2 w-64 bg-white border border-gray-900/10 shadow-xl z-50 max-h-72 overflow-auto scrollbar-hide">
                    {popularCurrencies.map((currency) => (
                      <button
                        key={currency.code}
                        onClick={() => {
                          setToCurrency(currency);
                          setShowToDropdown(false);
                        }}
                        className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-0"
                      >
                        <ReactCountryFlag countryCode={currency.flag} svg style={{ width: '1.2em', height: '1.2em' }} />
                        <span className="font-medium text-gray-900">{currency.code}</span>
                        <span className="text-xs text-gray-500 ml-auto">{currency.name}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <div className="text-2xl sm:text-4xl font-bold tracking-tight text-[#AE0059] pb-2 border-b-2 border-gray-200" style={{ fontVariantNumeric: 'tabular-nums' }}>
              {formatNumber(receiveAmount)}
            </div>
          </div>

          {/* Exchange Rate & Details */}
          <div className="mt-6 pt-4 border-t border-gray-900/10 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Exchange rate</span>
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin text-[#AE0059]" />
              ) : (
                <span className="text-sm font-semibold text-gray-900 tabular-nums">
                  1 {fromCurrency.code} = {exchangeRate.toFixed(4)} {toCurrency.code}
                </span>
              )}
            </div>

            {/* Payment Method */}
            <div>
              <span className="text-sm text-gray-600 block mb-2">Payment method</span>
              <div className="grid grid-cols-4 gap-2">
                {paymentMethods.map((method) => (
                  <button
                    key={method.id}
                    onClick={() => setPaymentMethod(method.id)}
                    className={cn(
                      "px-2 py-2 text-xs font-medium border transition-all flex flex-col items-center gap-0.5",
                      paymentMethod === method.id
                        ? "border-[#AE0059] bg-[#AE0059] text-white"
                        : "border-gray-200 text-gray-700 hover:border-gray-400"
                    )}
                  >
                    <span>{method.name}</span>
                    <span className={cn(
                      "text-[10px]",
                      paymentMethod === method.id ? "text-white/80" : "text-gray-500"
                    )}>
                      {method.time}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Fee Breakdown */}
            {fees && (
              <div className="pt-3 space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Fee</span>
                  <span className="font-medium tabular-nums text-gray-900">{fromCurrency.symbol}{fees.transferFee.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between pt-2.5 border-t border-gray-200">
                  <span className="text-sm font-semibold text-gray-900">Total amount</span>
                  <span className="text-lg font-bold tabular-nums text-gray-900">{fromCurrency.symbol}{fees.totalCost.toFixed(2)}</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* CTA */}
        <div className="border-t border-gray-900/10 p-4 bg-gray-50/50">
          <Button asChild className="w-full bg-gradient-to-r from-[#AE0059] to-[#FB9D0C] hover:from-[#9A004D] hover:to-[#E58D00] text-white h-11 text-sm font-medium uppercase tracking-wide shadow-sm">
            <Link href="/register">
              Get started
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
