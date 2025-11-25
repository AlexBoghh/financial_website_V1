'use client';
import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';
import { ArrowRight, Check, Clock, Loader2 } from 'lucide-react';

export function InstantTransferVisual() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 3);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-full flex items-center justify-center p-8">
      <Card className="w-full max-w-md p-6 space-y-6 bg-white shadow-2xl border border-gray-100">
        {/* From */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-full bg-gradient-to-br from-[#AE0059] to-[#D84B7F] flex items-center justify-center">
              <span className="text-white font-semibold text-sm">MR</span>
            </div>
            <div>
              <p className="text-sm text-gray-500">From</p>
              <p className="font-semibold text-gray-900">Michael Roberts</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-gray-900">$5,000</p>
            <p className="text-sm text-gray-500">USD</p>
          </div>
        </div>

        {/* Arrow with animation */}
        <div className="relative py-4">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t-2 border-dashed border-gray-200"></div>
          </div>
          <div className="relative flex justify-center">
            <div
              className={`bg-white px-2 transition-all duration-500 ${
                step === 1 ? 'scale-125 text-[#AE0059]' : 'scale-100 text-gray-400'
              }`}
            >
              <ArrowRight className="h-6 w-6" />
            </div>
          </div>
        </div>

        {/* To */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-full bg-gradient-to-br from-[#FB9D0C] to-[#FFC107] flex items-center justify-center">
              <span className="text-white font-semibold text-sm">EW</span>
            </div>
            <div>
              <p className="text-sm text-gray-500">To</p>
              <p className="font-semibold text-gray-900">Emma Wilson</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-gray-900">€4,650</p>
            <p className="text-sm text-gray-500">EUR</p>
          </div>
        </div>

        {/* Status - Minimal design */}
        <div className="mt-4 pt-4 border-t border-gray-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {step === 0 && (
                <>
                  <Clock className="h-4 w-4 text-gray-400" />
                  <span className="text-sm text-gray-600">Ready to send</span>
                </>
              )}
              {step === 1 && (
                <>
                  <Loader2 className="h-4 w-4 text-[#AE0059] animate-spin" />
                  <span className="text-sm text-gray-600">Processing transfer...</span>
                </>
              )}
              {step === 2 && (
                <>
                  <div className="h-4 w-4 rounded-full bg-[#AE0059] flex items-center justify-center">
                    <Check className="h-2.5 w-2.5 text-white" />
                  </div>
                  <span className="text-sm font-medium text-gray-900">Completed</span>
                </>
              )}
            </div>
            {step === 2 && (
              <span className="text-xs text-gray-500">2.3s</span>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}
