'use client';
import { useEffect, useState, useRef } from 'react';
import { Card } from '@/components/ui/card';
import { TrendingUp, ArrowUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';

export function AnalyticsVisual() {
  const [animatedValues, setAnimatedValues] = useState({
    transactions: 0,
    volume: 0,
    growth: 0,
  });

  const chartData = [
    { day: 'Mon', value: 1200 },
    { day: 'Tue', value: 1950 },
    { day: 'Wed', value: 1350 },
    { day: 'Thu', value: 2400 },
    { day: 'Fri', value: 1650 },
    { day: 'Sat', value: 2700 },
    { day: 'Sun', value: 2100 },
  ];

  const [animatedData, setAnimatedData] = useState(
    chartData.map(item => ({ ...item, value: 0 }))
  );

  const [isVisible, setIsVisible] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setIsVisible(true);
          setHasAnimated(true);
        }
      },
      { threshold: 0.3 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      if (containerRef.current) {
        observer.unobserve(containerRef.current);
      }
    };
  }, [hasAnimated]);

  useEffect(() => {
    if (!isVisible) return;

    const targetValues = {
      transactions: 1847,
      volume: 284500,
      growth: 23.8,
    };

    const duration = 1500;
    const steps = 60;
    const stepDuration = duration / steps;

    let currentStep = 0;

    const interval = setInterval(() => {
      currentStep++;
      const progress = Math.min(currentStep / steps, 1);

      // Easing function (ease-out)
      const easeProgress = 1 - Math.pow(1 - progress, 3);

      setAnimatedValues({
        transactions: Math.floor(targetValues.transactions * easeProgress),
        volume: Math.floor(targetValues.volume * easeProgress),
        growth: Number((targetValues.growth * easeProgress).toFixed(1)),
      });

      // Animate chart data with wave effect
      setAnimatedData(
        chartData.map((item, i) => {
          const barProgress = Math.max(0, Math.min(1, (progress * 1.4) - (i * 0.12)));
          const barEase = 1 - Math.pow(1 - barProgress, 3);
          return { ...item, value: Math.floor(item.value * barEase) };
        })
      );

      if (currentStep >= steps) {
        clearInterval(interval);
      }
    }, stepDuration);

    return () => clearInterval(interval);
  }, [isVisible]);

  return (
    <div ref={containerRef} className="w-full h-full flex items-center justify-center p-8">
      <Card className="w-full max-w-md p-6 space-y-6 bg-white shadow-2xl border-0">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">Weekly Overview</h3>
          <div className="flex items-center gap-1 text-green-600">
            <TrendingUp className="h-4 w-4" />
            <span className="text-sm font-semibold">+{animatedValues.growth}%</span>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-gradient-to-br from-[#AE0059]/5 to-[#AE0059]/10 border border-[#AE0059]/20">
            <p className="text-xs text-gray-600 mb-1">Total Transactions</p>
            <p className="text-2xl font-bold text-gray-900">
              {animatedValues.transactions.toLocaleString()}
            </p>
            <div className="flex items-center gap-1 mt-1">
              <ArrowUp className="h-3 w-3 text-green-600" />
              <span className="text-xs text-green-600">+12.5%</span>
            </div>
          </div>

          <div className="p-4 rounded-lg bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200">
            <p className="text-xs text-gray-600 mb-1">Total Volume</p>
            <p className="text-2xl font-bold text-gray-900">
              ${(animatedValues.volume / 1000).toFixed(0)}K
            </p>
            <div className="flex items-center gap-1 mt-1">
              <ArrowUp className="h-3 w-3 text-green-600" />
              <span className="text-xs text-green-600">+8.3%</span>
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="space-y-2">
          <p className="text-xs font-medium text-gray-600">Transaction Activity</p>
          <div className="h-40 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={animatedData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#9ca3af', fontSize: 12 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#9ca3af', fontSize: 12 }}
                />
                <Bar
                  dataKey="value"
                  fill="url(#colorGradient)"
                  radius={[8, 8, 0, 0]}
                  isAnimationActive={false}
                />
                <defs>
                  <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FB9D0C" stopOpacity={1} />
                    <stop offset="100%" stopColor="#AE0059" stopOpacity={1} />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Footer Stats */}
        <div className="pt-4 border-t border-gray-200 flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500">Avg. Transaction</p>
            <p className="text-sm font-semibold text-gray-900">$154.00</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Success Rate</p>
            <p className="text-sm font-semibold text-gray-900">99.8%</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Active Users</p>
            <p className="text-sm font-semibold text-gray-900">2.4K</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
