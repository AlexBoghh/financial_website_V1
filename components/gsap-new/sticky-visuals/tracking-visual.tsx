'use client';
import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, Circle, Clock } from 'lucide-react';

const steps = [
  { label: 'Payment Initiated', time: '10:32 AM', status: 'completed' },
  { label: 'Verification Complete', time: '10:32 AM', status: 'completed' },
  { label: 'Processing Transfer', time: '10:33 AM', status: 'active' },
  { label: 'Transfer Complete', time: 'Pending', status: 'pending' },
];

export function TrackingVisual() {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 4);
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-full flex items-center justify-center p-8">
      <Card className="w-full max-w-md p-6 space-y-6 bg-white shadow-2xl border-0">
        <div className="space-y-2">
          <h3 className="text-lg font-semibold text-gray-900">Transaction #TR-4829</h3>
          <div className="flex items-center gap-2">
            <Badge
              variant="secondary"
              className={`${
                activeStep === 3
                  ? 'bg-green-100 text-green-700'
                  : 'bg-[#AE0059]/10 text-[#AE0059]'
              }`}
            >
              {activeStep === 3 ? 'Completed' : 'In Progress'}
            </Badge>
            <span className="text-sm text-gray-500">$2,500.00 USD</span>
          </div>
        </div>

        <div className="space-y-4">
          {steps.map((step, index) => {
            const isCompleted = index < activeStep;
            const isActive = index === activeStep;
            const isPending = index > activeStep;

            return (
              <div key={index} className="flex gap-4">
                {/* Timeline indicator */}
                <div className="flex flex-col items-center">
                  <div
                    className={`flex items-center justify-center w-8 h-8 rounded-full border-2 transition-all duration-500 ${
                      isCompleted
                        ? 'bg-green-500 border-green-500'
                        : isActive
                        ? 'bg-[#AE0059] border-[#AE0059] scale-110'
                        : 'bg-white border-gray-300'
                    }`}
                  >
                    {isCompleted ? (
                      <Check className="h-4 w-4 text-white" />
                    ) : isActive ? (
                      <Circle className="h-3 w-3 text-white fill-white animate-pulse" />
                    ) : (
                      <Circle className="h-3 w-3 text-gray-300" />
                    )}
                  </div>
                  {index < steps.length - 1 && (
                    <div
                      className={`w-0.5 h-12 transition-all duration-500 ${
                        isCompleted ? 'bg-green-500' : 'bg-gray-200'
                      }`}
                    ></div>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 pb-8">
                  <p
                    className={`font-medium transition-colors duration-300 ${
                      isCompleted || isActive ? 'text-gray-900' : 'text-gray-400'
                    }`}
                  >
                    {step.label}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <Clock className="h-3 w-3 text-gray-400" />
                    <p
                      className={`text-sm transition-colors duration-300 ${
                        isPending ? 'text-gray-400' : 'text-gray-600'
                      }`}
                    >
                      {step.time}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="pt-4 border-t border-gray-200">
          <p className="text-xs text-gray-500">
            Estimated completion:{' '}
            <span className="font-medium text-gray-700">
              {activeStep === 3 ? 'Completed' : '~30 seconds'}
            </span>
          </p>
        </div>
      </Card>
    </div>
  );
}
