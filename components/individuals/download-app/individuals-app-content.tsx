"use client";

import { AnimatedList } from "@/components/ui/animated-list";
import { CheckCircle2, Clock, Bell, Settings } from "lucide-react";

interface Transaction {
  id: string;
  type: string;
  recipient: string;
  amount: string;
  currency: string;
  status: "completed" | "pending";
  time: string;
  country: string;
}

const transactions: Transaction[] = [
  {
    id: "1",
    type: "Family Support",
    recipient: "Maria Santos",
    amount: "500",
    currency: "USD",
    status: "completed",
    time: "2 min ago",
    country: "Philippines"
  },
  {
    id: "2",
    type: "Money Transfer",
    recipient: "John Okonkwo",
    amount: "350",
    currency: "GBP",
    status: "completed",
    time: "5 min ago",
    country: "Nigeria"
  },
  {
    id: "3",
    type: "Bill Payment",
    recipient: "Ana Rodriguez",
    amount: "200",
    currency: "EUR",
    status: "completed",
    time: "12 min ago",
    country: "Mexico"
  },
  {
    id: "4",
    type: "Money Transfer",
    recipient: "Wei Chen",
    amount: "1,000",
    currency: "USD",
    status: "pending",
    time: "18 min ago",
    country: "China"
  },
  {
    id: "5",
    type: "Family Support",
    recipient: "Priya Sharma",
    amount: "750",
    currency: "GBP",
    status: "completed",
    time: "25 min ago",
    country: "India"
  },
  {
    id: "6",
    type: "Money Transfer",
    recipient: "Ahmed Hassan",
    amount: "400",
    currency: "EUR",
    status: "completed",
    time: "32 min ago",
    country: "Egypt"
  },
  {
    id: "7",
    type: "Tuition Payment",
    recipient: "Sarah Kim",
    amount: "2,500",
    currency: "USD",
    status: "completed",
    time: "45 min ago",
    country: "South Korea"
  },
  {
    id: "8",
    type: "Money Transfer",
    recipient: "Pedro Silva",
    amount: "600",
    currency: "EUR",
    status: "completed",
    time: "1 hour ago",
    country: "Brazil"
  },
];

function TransactionItem({ transaction }: { transaction: Transaction }) {
  return (
    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg w-full">
      <div className="flex items-center gap-3">
        <div className={`w-9 h-9 rounded-full flex items-center justify-center ${
          transaction.status === "completed"
            ? "bg-gradient-to-br from-[#AE0059] to-[#FB9D0C]"
            : "bg-gray-200"
        }`}>
          {transaction.status === "completed" ? (
            <CheckCircle2 className="w-4 h-4 text-white" />
          ) : (
            <Clock className="w-4 h-4 text-gray-500 animate-pulse" />
          )}
        </div>
        <div>
          <div className="font-semibold text-gray-900 text-xs">{transaction.recipient}</div>
          <div className="text-[10px] text-gray-500">{transaction.country}</div>
        </div>
      </div>
      <div className="text-right">
        <div className="font-bold text-gray-900 text-xs">{transaction.amount} {transaction.currency}</div>
        <div className="text-[10px] text-gray-500">{transaction.time}</div>
      </div>
    </div>
  );
}

export default function IndividualsAppContent() {
  return (
    <div className="w-full h-full flex flex-col bg-white">
      {/* Status Bar - accounting for notch */}
      <div className="pt-14 pb-2 px-4">
        <div className="flex items-center justify-between text-[10px] text-gray-600">
          <span>9:41 AM</span>
          <div className="flex items-center gap-1">
            <span>100%</span>
          </div>
        </div>
      </div>

      {/* App Header */}
      <div className="px-4 pb-4 border-b border-gray-100">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-base font-bold text-gray-900">My Transfers</h3>
          <div className="flex items-center gap-2">
            <button className="w-7 h-7 rounded-full bg-gray-50 flex items-center justify-center">
              <Bell className="w-3.5 h-3.5 text-gray-600" />
            </button>
            <button className="w-7 h-7 rounded-full bg-gray-50 flex items-center justify-center">
              <Settings className="w-3.5 h-3.5 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Balance card */}
        <div className="bg-gradient-to-br from-[#AE0059] to-[#FB9D0C] rounded-xl p-4 mb-3">
          <div className="text-[10px] text-white/70 mb-1">Total Sent This Month</div>
          <div className="text-2xl font-bold text-white mb-2">$4,850.00</div>
          <div className="flex gap-2">
            <button className="text-[10px] bg-white/20 text-white px-3 py-1 rounded-lg font-semibold">
              Send Money
            </button>
            <button className="text-[10px] bg-white/20 text-white px-3 py-1 rounded-lg font-semibold">
              Track
            </button>
          </div>
        </div>

        <p className="text-[11px] text-gray-500">Recent transfers</p>
      </div>

      {/* Transaction List */}
      <div className="flex-1 overflow-y-auto px-4 py-4 scrollbar-hide">
        <AnimatedList delay={2000}>
          {transactions.map((transaction) => (
            <TransactionItem key={transaction.id} transaction={transaction} />
          ))}
        </AnimatedList>
      </div>

      {/* Bottom Navigation Bar */}
      <div className="border-t border-gray-100 px-6 py-3 pb-6 bg-white">
        <div className="flex items-center justify-around">
          <div className="flex flex-col items-center gap-1">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#AE0059] to-[#FB9D0C] flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
            </div>
            <span className="text-[9px] font-medium text-[#AE0059]">Home</span>
          </div>
          <div className="flex flex-col items-center gap-1 opacity-40">
            <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
              <svg className="w-4 h-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <span className="text-[9px] text-gray-600">Send</span>
          </div>
          <div className="flex flex-col items-center gap-1 opacity-40">
            <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
              <svg className="w-4 h-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <span className="text-[9px] text-gray-600">Profile</span>
          </div>
        </div>
      </div>
    </div>
  );
}
