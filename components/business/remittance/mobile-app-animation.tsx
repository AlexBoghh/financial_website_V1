"use client";

import { useState, useEffect } from "react";
import AnimatedNumber from "@/components/ui/animated-number";
import { AnimatedList } from "@/components/ui/animated-list";
import { Check, Clock, ArrowUpRight } from "lucide-react";

interface Transaction {
  id: number;
  name: string;
  amount: string;
  status: "completed" | "pending";
  time: string;
}

const initialTransactions: Transaction[] = [
  { id: 1, name: "ACME Corp - Supplier", amount: "$12,450", status: "completed", time: "2m ago" },
  { id: 2, name: "Payroll March 2025", amount: "$45,230", status: "completed", time: "1h ago" },
  { id: 3, name: "GlobalTech Invoice", amount: "$8,920", status: "pending", time: "2h ago" },
  { id: 4, name: "Office Supplies", amount: "$1,240", status: "completed", time: "3h ago" },
  { id: 5, name: "Tech Solutions Ltd", amount: "$5,680", status: "completed", time: "4h ago" },
  { id: 6, name: "Marketing Campaign", amount: "$3,200", status: "pending", time: "5h ago" },
];

const TransactionItem = ({ name, amount, status, time }: Transaction) => (
  <div className="flex items-center gap-2 p-2 bg-white rounded-lg border border-gray-100 shadow-sm w-full">
    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
      status === "completed" ? "bg-green-100" : "bg-yellow-100"
    }`}>
      {status === "completed" ? (
        <Check className="w-3.5 h-3.5 text-green-600" />
      ) : (
        <Clock className="w-3.5 h-3.5 text-yellow-600" />
      )}
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-[10px] font-semibold text-gray-900 truncate leading-tight">{name}</p>
      <p className="text-[9px] text-gray-500 leading-tight">{time}</p>
    </div>
    <div className="text-right flex-shrink-0">
      <p className="text-[10px] font-bold text-gray-900 whitespace-nowrap">{amount}</p>
      <p className={`text-[9px] leading-tight ${status === "completed" ? "text-green-600" : "text-yellow-600"}`}>
        {status === "completed" ? "Sent" : "Processing"}
      </p>
    </div>
  </div>
);

export default function MobileAppAnimation() {
  const [balance, setBalance] = useState(124563.89);
  const [transactions, setTransactions] = useState(initialTransactions);

  useEffect(() => {
    // Simulate new transaction every 20 seconds
    const interval = setInterval(() => {
      const newTransaction: Transaction = {
        id: Date.now(),
        name: `Payment #${Math.floor(Math.random() * 9000) + 1000}`,
        amount: `$${(Math.random() * 20000 + 1000).toFixed(0)}`,
        status: Math.random() > 0.5 ? "completed" : "pending",
        time: "Just now",
      };

      setTransactions((prev) => {
        const updated = [newTransaction, ...prev];
        return updated.slice(0, 6); // Keep only 6 items
      });
      setBalance((prev) => prev + Math.random() * 1000 - 500);
    }, 20000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-full bg-gradient-to-br from-[#2d5f3f] to-[#1a4d2e] p-4 overflow-hidden">
      {/* Status Bar */}
      <div className="flex items-center justify-between mb-4 text-white text-xs">
        <span>9:41</span>
        <div className="flex items-center gap-1">
          <div className="w-4 h-3 border border-white rounded-sm" />
          <div className="w-1 h-1 bg-white rounded-full" />
        </div>
      </div>

      {/* Header */}
      <div className="mb-6">
        <p className="text-white/80 text-xs mb-1">Total Balance</p>
        <div className="flex items-baseline gap-1">
          <span className="text-white text-2xl font-bold">$</span>
          <AnimatedNumber
            value={balance}
            className="text-white text-2xl font-bold"
            decimals={2}
          />
        </div>
        <div className="flex items-center gap-1 mt-1">
          <ArrowUpRight className="w-3 h-3 text-green-400" />
          <span className="text-green-400 text-xs font-medium">+12.5% this month</span>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-3 gap-2 mb-6">
        <button className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center border border-white/20">
          <div className="text-xl mb-1">💸</div>
          <span className="text-white text-xs">Send</span>
        </button>
        <button className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center border border-white/20">
          <div className="text-xl mb-1">📊</div>
          <span className="text-white text-xs">Analytics</span>
        </button>
        <button className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center border border-white/20">
          <div className="text-xl mb-1">⚙️</div>
          <span className="text-white text-xs">Settings</span>
        </button>
      </div>

      {/* Transactions Header */}
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-white font-semibold text-sm">Recent Activity</h3>
        <button className="text-white/60 text-xs">View All</button>
      </div>

      {/* Animated Transaction List */}
      <AnimatedList delay={1000} className="gap-1.5">
        {transactions.map((transaction) => (
          <TransactionItem key={transaction.id} {...transaction} />
        ))}
      </AnimatedList>
    </div>
  );
}
