"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Lock, User, CreditCard, Building, Smartphone, CheckCircle2, MapPin } from "lucide-react";

// Step 1: Create Account Animation
export function CreateAccountAnimation() {
  const [step, setStep] = useState(0);
  const fields = [
    { icon: User, label: "Full Name", value: "John Smith" },
    { icon: Mail, label: "Email", value: "john.smith@email.com" },
    { icon: Lock, label: "Password", value: "••••••••" }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-full flex items-center justify-center p-8">
      <div className="w-full max-w-sm space-y-4">
        <div className="text-center mb-6">
          <h3 className="text-lg font-bold text-gray-900 mb-1">Create Account</h3>
          <p className="text-sm text-gray-600">Join thousands of users</p>
        </div>

        <div className="space-y-3">
          {fields.map((field, index) => {
            const FieldIcon = field.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{
                  opacity: step > index ? 1 : 0.3,
                  x: 0,
                  scale: step === index + 1 ? 1.02 : 1
                }}
                transition={{ duration: 0.3 }}
                className="relative"
              >
                <div className={`flex items-center gap-3 p-3 rounded-lg border-2 ${
                  step > index ? 'border-[#AE0059] bg-[#AE0059]/5' : 'border-gray-200 bg-white'
                } transition-all`}>
                  <FieldIcon className={`w-5 h-5 ${step > index ? 'text-[#AE0059]' : 'text-gray-400'}`} />
                  <div className="flex-1">
                    <div className="text-xs text-gray-500 mb-0.5">{field.label}</div>
                    <div className="font-medium text-sm text-gray-900">
                      {step > index ? field.value : ""}
                    </div>
                  </div>
                  {step > index && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <CheckCircle2 className="w-5 h-5 text-[#AE0059]" />
                    </motion.div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {step === 3 && (
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full py-3 bg-gradient-to-r from-[#AE0059] to-[#FB9D0C] text-white rounded-lg font-semibold"
          >
            Create Account
          </motion.button>
        )}
      </div>
    </div>
  );
}

// Step 2: Transfer Details Animation
export function TransferDetailsAnimation() {
  const [amount, setAmount] = useState(0);
  const [converting, setConverting] = useState(false);
  const exchangeRate = 1.32;

  useEffect(() => {
    const interval = setInterval(() => {
      setConverting(true);
      setAmount((prev) => {
        const newAmount = prev >= 1000 ? 100 : prev + 100;
        return newAmount;
      });
      setTimeout(() => setConverting(false), 300);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-full flex items-center justify-center p-8">
      <div className="w-full max-w-sm space-y-6">
        <div className="text-center mb-6">
          <h3 className="text-lg font-bold text-gray-900 mb-1">Transfer Details</h3>
          <p className="text-sm text-gray-600">See live exchange rates</p>
        </div>

        <div className="bg-white border-2 border-gray-200 rounded-xl p-4">
          <div className="text-xs text-gray-500 mb-2">You send</div>
          <div className="flex items-center justify-between">
            <motion.div
              key={amount}
              initial={{ scale: 1.1, color: "#AE0059" }}
              animate={{ scale: 1, color: "#111827" }}
              className="text-3xl font-bold"
            >
              ${amount}
            </motion.div>
            <div className="flex items-center gap-2 px-3 py-1 bg-gray-100 rounded-lg">
              <span className="text-sm font-semibold">USD</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center">
          <motion.div
            animate={{ rotate: converting ? 180 : 0 }}
            transition={{ duration: 0.3 }}
            className="w-10 h-10 rounded-full bg-gradient-to-br from-[#AE0059] to-[#FB9D0C] flex items-center justify-center"
          >
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
            </svg>
          </motion.div>
        </div>

        <div className="bg-gradient-to-br from-[#AE0059]/10 to-[#FB9D0C]/10 border-2 border-[#AE0059] rounded-xl p-4">
          <div className="text-xs text-gray-600 mb-2">Recipient gets</div>
          <div className="flex items-center justify-between">
            <motion.div
              key={amount}
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              className="text-3xl font-bold bg-gradient-to-r from-[#AE0059] to-[#FB9D0C] bg-clip-text text-transparent"
            >
              £{(amount * exchangeRate).toFixed(2)}
            </motion.div>
            <div className="flex items-center gap-2 px-3 py-1 bg-white rounded-lg">
              <span className="text-sm font-semibold">GBP</span>
            </div>
          </div>
        </div>

        <div className="text-center text-xs text-gray-500">
          Rate: 1 USD = {exchangeRate} GBP
        </div>
      </div>
    </div>
  );
}

// Step 3: Payment Methods Animation
export function PaymentMethodAnimation() {
  const [activeTab, setActiveTab] = useState(0);
  const methods = [
    { icon: Building, name: "Bank Transfer", fee: "Free", time: "1-2 days" },
    { icon: CreditCard, name: "Debit Card", fee: "$2.99", time: "Instant" },
    { icon: Smartphone, name: "Apple Pay", fee: "$1.99", time: "Instant" }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % 3);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const activeMethod = methods[activeTab];
  const ActiveIcon = activeMethod.icon;

  return (
    <div className="w-full h-full flex items-center justify-center p-8">
      <div className="w-full max-w-sm space-y-6">
        <div className="text-center mb-6">
          <h3 className="text-lg font-bold text-gray-900 mb-1">Payment Method</h3>
          <p className="text-sm text-gray-600">Choose how to pay</p>
        </div>

        <div className="flex gap-2 p-1 bg-gray-100 rounded-xl">
          {methods.map((method, index) => {
            const MethodIcon = method.icon;
            return (
              <button
                key={index}
                onClick={() => setActiveTab(index)}
                className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                  activeTab === index
                    ? 'bg-white text-[#AE0059] shadow-sm'
                    : 'text-gray-600'
                }`}
              >
                <MethodIcon className="w-4 h-4 mx-auto mb-1" />
                <div className="text-xs">{method.name.split(' ')[0]}</div>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="bg-white border-2 border-gray-200 rounded-xl p-6"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#AE0059]/10 to-[#FB9D0C]/10 flex items-center justify-center">
                <ActiveIcon className="w-7 h-7 text-[#AE0059]" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900">{activeMethod.name}</h4>
                <p className="text-sm text-gray-600">Fast & Secure</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between py-2 border-b border-gray-100">
                <span className="text-sm text-gray-600">Processing Fee</span>
                <span className="font-semibold text-gray-900">{activeMethod.fee}</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-gray-100">
                <span className="text-sm text-gray-600">Delivery Time</span>
                <span className="font-semibold text-gray-900">{activeMethod.time}</span>
              </div>
            </div>

            <button className="w-full mt-6 py-3 bg-gradient-to-r from-[#AE0059] to-[#FB9D0C] text-white rounded-lg font-semibold">
              Select {activeMethod.name}
            </button>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

// Step 4: Send & Track Animation
export function SendTrackAnimation() {
  const [progress, setProgress] = useState(0);
  const steps = [
    { label: "Payment confirmed", icon: CheckCircle2 },
    { label: "Processing transfer", icon: CheckCircle2 },
    { label: "Money sent", icon: CheckCircle2 },
    { label: "Delivered", icon: MapPin }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 25));
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  const currentStep = Math.floor(progress / 25);

  return (
    <div className="w-full h-full flex items-center justify-center p-8">
      <div className="w-full max-w-sm space-y-6">
        <div className="text-center mb-6">
          <h3 className="text-lg font-bold text-gray-900 mb-1">Track Transfer</h3>
          <p className="text-sm text-gray-600">Real-time updates</p>
        </div>

        <div className="relative">
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-[#AE0059] to-[#FB9D0C]"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
          <div className="text-center mt-2 text-sm font-semibold text-[#AE0059]">
            {progress}% Complete
          </div>
        </div>

        <div className="space-y-4">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0.3 }}
              animate={{
                opacity: index <= currentStep ? 1 : 0.3,
                x: index === currentStep ? 5 : 0
              }}
              transition={{ duration: 0.3 }}
              className={`flex items-center gap-3 p-3 rounded-lg ${
                index <= currentStep
                  ? 'bg-gradient-to-br from-[#AE0059]/10 to-[#FB9D0C]/10 border-2 border-[#AE0059]'
                  : 'bg-white border-2 border-gray-200'
              }`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                index <= currentStep
                  ? 'bg-gradient-to-br from-[#AE0059] to-[#FB9D0C]'
                  : 'bg-gray-200'
              }`}>
                {index <= currentStep ? (
                  <CheckCircle2 className="w-5 h-5 text-white" />
                ) : (
                  <div className="w-3 h-3 rounded-full bg-white"></div>
                )}
              </div>
              <div className="flex-1">
                <div className={`font-semibold text-sm ${
                  index <= currentStep ? 'text-gray-900' : 'text-gray-400'
                }`}>
                  {step.label}
                </div>
                {index === currentStep && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-xs text-[#AE0059] font-medium mt-0.5"
                  >
                    In progress...
                  </motion.div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
