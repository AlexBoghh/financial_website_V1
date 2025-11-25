'use client';
import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowUpDown } from 'lucide-react';
import { US, GB, EU, JP, CA } from 'country-flag-icons/react/3x2';

const currencies = [
  { code: 'USD', name: 'US Dollar', Flag: US, balance: 12450.5, change: 0 },
  { code: 'EUR', name: 'Euro', Flag: EU, balance: 8230.25, change: 2.3 },
  { code: 'GBP', name: 'British Pound', Flag: GB, balance: 5180.0, change: 1.2 },
  { code: 'JPY', name: 'Japanese Yen', Flag: JP, balance: 1847000, change: -0.8 },
  { code: 'CAD', name: 'Canadian Dollar', Flag: CA, balance: 6720.75, change: 1.5 },
];

export function CurrencyVisual() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [rates, setRates] = useState(currencies.map((c) => c.change));

  useEffect(() => {
    const interval = setInterval(() => {
      setSelectedIndex((prev) => (prev + 1) % currencies.length);

      // Animate rates slightly
      setRates((prev) =>
        prev.map(() => (Math.random() - 0.5) * 5)
      );
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-full flex items-center justify-center p-8">
      <Card className="w-full max-w-md p-6 space-y-4 bg-white shadow-2xl border-0">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">Multi-Currency Wallet</h3>
          <Badge variant="secondary" className="bg-[#AE0059]/10 text-[#AE0059]">
            5 Active
          </Badge>
        </div>

        <div className="space-y-2">
          {currencies.map((currency, index) => {
            const isSelected = index === selectedIndex;
            const currentRate = rates[index];
            const FlagIcon = currency.Flag;

            return (
              <div
                key={currency.code}
                className={`p-4 rounded-lg transition-all duration-500 border-2 ${
                  isSelected
                    ? 'bg-gradient-to-r from-[#AE0059]/5 to-pink-50 border-[#AE0059] scale-105'
                    : 'bg-gray-50 border-gray-200'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-7 rounded overflow-hidden shadow-sm">
                      <FlagIcon className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <p
                        className={`font-semibold transition-colors ${
                          isSelected ? 'text-[#AE0059]' : 'text-gray-900'
                        }`}
                      >
                        {currency.code}
                      </p>
                      <p className="text-xs text-gray-500">{currency.name}</p>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="font-bold text-gray-900">
                      {currency.code === 'JPY'
                        ? `¥${currency.balance.toLocaleString('en-US')}`
                        : currency.code === 'USD'
                        ? `$${currency.balance.toLocaleString('en-US')}`
                        : currency.code === 'EUR'
                        ? `€${currency.balance.toLocaleString('en-US')}`
                        : currency.code === 'GBP'
                        ? `£${currency.balance.toLocaleString('en-US')}`
                        : `$${currency.balance.toLocaleString('en-US')}`}
                    </p>
                    <div
                      className={`flex items-center gap-1 text-xs ${
                        currentRate >= 0 ? 'text-green-600' : 'text-red-600'
                      }`}
                    >
                      <ArrowUpDown className="h-3 w-3" />
                      <span>
                        {currentRate >= 0 ? '+' : ''}
                        {currentRate.toFixed(1)}%
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="pt-4 border-t border-gray-200 flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500">Total Balance</p>
            <p className="text-lg font-bold text-gray-900">$34,428.50</p>
          </div>
          <button className="px-4 py-2 bg-[#AE0059] text-white text-sm font-medium rounded-lg hover:bg-[#8B0047] transition-colors">
            Exchange
          </button>
        </div>
      </Card>
    </div>
  );
}
