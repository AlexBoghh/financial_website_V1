'use client';
import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ArrowRight, Check } from 'lucide-react';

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
      <Card className="w-full max-w-md p-6 space-y-6 bg-white shadow-2xl border-0">
        {/* From */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Avatar className="h-12 w-12">
              <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=John" />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm text-gray-500">From</p>
              <p className="font-semibold">John Doe</p>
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
            <div className="w-full border-t-2 border-dashed border-gray-300"></div>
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
            <Avatar className="h-12 w-12">
              <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" />
              <AvatarFallback>SM</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm text-gray-500">To</p>
              <p className="font-semibold">Sarah Miller</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-gray-900">€4,650</p>
            <p className="text-sm text-gray-500">EUR</p>
          </div>
        </div>

        {/* Status */}
        <div
          className={`mt-4 p-4 rounded-lg transition-all duration-500 ${
            step === 2
              ? 'bg-green-50 border-2 border-green-500'
              : 'bg-gray-50 border-2 border-gray-200'
          }`}
        >
          <div className="flex items-center gap-2">
            <div
              className={`rounded-full p-1 transition-all duration-500 ${
                step === 2 ? 'bg-green-500' : 'bg-gray-300'
              }`}
            >
              <Check className="h-4 w-4 text-white" />
            </div>
            <p
              className={`font-semibold transition-colors duration-500 ${
                step === 2 ? 'text-green-700' : 'text-gray-600'
              }`}
            >
              {step === 0 && 'Ready to send'}
              {step === 1 && 'Processing...'}
              {step === 2 && 'Transfer completed!'}
            </p>
          </div>
          <p className="text-xs text-gray-500 mt-1 ml-7">
            {step === 2 ? 'Completed in 2.3 seconds' : 'Instant transfer'}
          </p>
        </div>
      </Card>
    </div>
  );
}
