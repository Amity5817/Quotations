"use client";

import { useEffect, useState } from "react";

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalClients: 0,
    totalQuotations: 0,
    revenue: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/dashboard/stats")
      .then((res) => res.json())
      .then((data) => {
        if (!data.error) {
          setStats(data);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Dashboard core fetch error:", err);
        setLoading(false);
      });
  }, []);

  // Helper Function for Compact Indian Layout
  const formatRevenue = (num: number) => {
  if (num === 0) return "₹0.00";

  // 1 Kharab = 100 Arab = 10,000 Crore = 100,000,000,000 (11 Zeros)
  if (num >= 100000000000) {
    return `₹${(num / 100000000000).toFixed(2)} Kharab`;
  }
  // 1 Arab = 100 Crore = 1,000,000,000 (9 Zeros)
  else if (num >= 1000000000) {
    return `₹${(num / 1000000000).toFixed(2)} Arab`;
  }
  // 1 Crore = 10,000,000 (7 Zeros)
  else if (num >= 10000000) {
    return `₹${(num / 10000000).toFixed(2)} Cr`;
  }
  // 1 Lakh = 100,000 (5 Zeros)
  else if (num >= 100000) {
    return `₹${(num / 100000).toFixed(2)} Lakh`;
  }
  
  // Agar number chota hai toh normal comma separation ke sath dikhega
  return `₹${num.toLocaleString("en-IN", { minimumFractionDigits: 2 })}`;
};

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[200px]">
        <p className="text-sm font-medium text-gray-500 animate-pulse">
          Loading metrics, please wait...
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800 tracking-tight">
          Dashboard
        </h1>
        <p className="text-xs text-gray-500 mt-0.5">Real-time dynamic business metrics.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        
        {/* Card 1: Total Clients */}
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm flex flex-col justify-between min-h-[105px]">
          <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
            Total Clients
          </span>
          <div className="flex items-baseline space-x-2 mt-2">
            <span className="text-3xl font-bold text-gray-900 leading-none">
              {stats.totalClients}
            </span>
            <span className="text-[10px] font-medium text-green-600 bg-green-50 px-1.5 py-0.5 rounded">
              Live
            </span>
          </div>
        </div>

        {/* Card 2: Total Quotations */}
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm flex flex-col justify-between min-h-[105px]">
          <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
            Total Quotations
          </span>
          <div className="flex items-baseline space-x-2 mt-2">
            <span className="text-3xl font-bold text-gray-900 leading-none">
              {stats.totalQuotations}
            </span>
          </div>
        </div>

        {/* Card 3: Revenue (Fixed With Compact Abbreviation Method) */}
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm flex flex-col justify-between min-h-[105px]">
          <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
            Revenue
          </span>
          <div className="mt-2">
            {/* Font size standard 3xl hi rahega, data kabhi wrap ya break nahi hoga */}
            <span className="text-3xl font-bold text-gray-900 leading-none">
              {formatRevenue(stats.revenue)}
            </span>
          </div>
        </div>

      </div>
    </>
  );
}