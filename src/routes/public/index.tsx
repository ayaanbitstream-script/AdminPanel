import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Check, UserCheck } from "lucide-react";
import { useState } from "react";
import { useAdmin } from "../../context/AdminContext";

export const Route = createFileRoute("/public/")({
  component: OverviewDashboard,
});

const MONTHLY_REVENUE = [
  { label: "1 AUG", value: 18500 },
  { label: "2 AUG", value: 13200 },
  { label: "3 AUG", value: 14867 },
  { label: "4 AUG", value: 12900 },
  { label: "5 AUG", value: 16400 },
  { label: "6 AUG", value: 19600 },
  { label: "7 AUG", value: 16200 },
];

const DONUT_PALETTE = [
  "#6C92FF", // Cornflower Blue
  "#F4A27E", // Soft Coral
  "#F7D774", // Warm Yellow
  "#6EE7B7", // Mint Green
  "#A78BFA", // Soft Violet
  "#F472B6", // Rose Pink
];

function OverviewDashboard() {
  const { theme, orders, dishes, categories, bookings, adminUser } = useAdmin();
  const isDark = theme === "dark";
  const [timeframe, setTimeframe] = useState("This month");
  const [activeBarIdx, setActiveBarIdx] = useState<number>(2);

  const validOrders = orders.filter((o) => o.status !== "Cancelled");
  const dynamicOrderRevenue = validOrders.reduce((acc, o) => acc + o.price, 0);
  const displayRevenue = 92850 + dynamicOrderRevenue;
  const displayNetProfit = Math.round(displayRevenue * 0.607);

  const awaitingOrders = orders.filter(
    (o) => o.status === "New" || o.status === "Awaiting"
  ).length;
  const activeReservations = bookings.filter((b) => b.status !== "Cancelled").length;

  // Category distribution for Donut Chart
  const catStats = categories.map((cat, index) => {
    const count = dishes.filter((d) => d.category === cat.name).length;
    return {
      name: cat.name,
      count,
      color: DONUT_PALETTE[index % DONUT_PALETTE.length],
    };
  });

  const totalDishesCount = Math.max(
    catStats.reduce((sum, c) => sum + c.count, 0),
    1
  );

  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  let accumulatedFraction = 0;

  const cardSurface = isDark
    ? "bg-[#18191D] border-white/[0.06]"
    : "bg-white border-black/[0.06] shadow-xs";

  return (
    <div className="space-y-6">
      {/* Greeting & Period Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-[28px] font-semibold tracking-tight flex items-center gap-2">
            Hello, {adminUser?.name || "Admin"}! <span>👋</span>
          </h1>
          <p className={`text-xs sm:text-sm mt-1 ${isDark ? "text-zinc-400" : "text-zinc-500"}`}>
            This is what&apos;s happening in Saffron &amp; Salt {timeframe.toLowerCase()}.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <select
            value={timeframe}
            onChange={(e) => setTimeframe(e.target.value)}
            className={`px-3.5 py-2 rounded-xl text-xs font-medium border outline-none cursor-pointer ${
              isDark
                ? "bg-[#18191D] border-white/[0.08] text-zinc-200"
                : "bg-white border-black/[0.08] text-zinc-700"
            }`}
          >
            <option>This month</option>
            <option>This week</option>
            <option>Last 30 days</option>
          </select>
        </div>
      </div>

      {/* Top Bento Section: 2x2 KPI Cards + Revenue Bar Chart */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        {/* Left 2x2 KPI Grid */}
        <div className="xl:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Primary Highlighted Contrast Card (Matches White Card in Reference) */}
          <div
            className={`rounded-[24px] p-5 flex flex-col justify-between transition-colors ${
              isDark
                ? "bg-[#F5F6F8] text-[#111214]"
                : "bg-[#16181D] text-white shadow-lg"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium opacity-75">Total revenue</span>
              <Link
                to="/public/orders"
                className="w-8 h-8 rounded-full bg-[#4F75FF] text-white flex items-center justify-center hover:scale-105 transition-transform"
              >
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="my-4 flex items-center gap-2 flex-wrap">
              <span className="text-2xl sm:text-[26px] font-bold tracking-tight">
                ₹ {displayRevenue.toLocaleString("en-IN")}
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#6EE7B7] text-[#064E3B]">
                +2.67%
              </span>
            </div>

            <span className="text-[11px] opacity-55">This month vs last</span>
          </div>

          {/* KPI Card 2: Total Orders */}
          <div className={`rounded-[24px] p-5 border flex flex-col justify-between ${cardSurface}`}>
            <div className="flex items-center justify-between">
              <span className={`text-xs font-medium ${isDark ? "text-zinc-300" : "text-zinc-600"}`}>
                Total orders
              </span>
              <Link
                to="/public/orders"
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                  isDark
                    ? "bg-white/[0.06] text-zinc-300 hover:bg-white/10"
                    : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
                }`}
              >
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="my-4 flex items-center gap-2.5">
              <span className="text-2xl sm:text-[28px] font-bold tracking-tight">
                {25 + orders.length}
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#F4A27E]/25 text-[#F4A27E]">
                -2.67%
              </span>
            </div>

            <span className={`text-[11px] ${isDark ? "text-zinc-500" : "text-zinc-400"}`}>
              This month vs last
            </span>
          </div>

          {/* KPI Card 3: Total Dishes */}
          <div className={`rounded-[24px] p-5 border flex flex-col justify-between ${cardSurface}`}>
            <div className="flex items-center justify-between">
              <span className={`text-xs font-medium ${isDark ? "text-zinc-300" : "text-zinc-600"}`}>
                Menu items
              </span>
              <Link
                to="/public/menu"
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                  isDark
                    ? "bg-white/[0.06] text-zinc-300 hover:bg-white/10"
                    : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
                }`}
              >
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="my-4 flex items-center gap-2.5">
              <span className="text-2xl sm:text-[28px] font-bold tracking-tight">
                {dishes.filter((d) => d.is_available).length}
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#F4A27E]/25 text-[#F4A27E]">
                {dishes.length} total
              </span>
            </div>

            <span className={`text-[11px] ${isDark ? "text-zinc-500" : "text-zinc-400"}`}>
              Across {categories.length} cuisines
            </span>
          </div>

          {/* KPI Card 4: Net Profit */}
          <div className={`rounded-[24px] p-5 border flex flex-col justify-between ${cardSurface}`}>
            <div className="flex items-center justify-between">
              <span className={`text-xs font-medium ${isDark ? "text-zinc-300" : "text-zinc-600"}`}>
                Net profit
              </span>
              <span
                className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  isDark ? "bg-white/[0.06] text-zinc-300" : "bg-zinc-100 text-zinc-700"
                }`}
              >
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>

            <div className="my-4 flex items-center gap-2 flex-wrap">
              <span className="text-2xl sm:text-[26px] font-bold tracking-tight">
                ₹ {displayNetProfit.toLocaleString("en-IN")}
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#6EE7B7] text-[#064E3B]">
                +2.67%
              </span>
            </div>

            <span className={`text-[11px] ${isDark ? "text-zinc-500" : "text-zinc-400"}`}>
              This month vs last
            </span>
          </div>
        </div>

        {/* Right Revenue Bar Chart Card */}
        <div className={`xl:col-span-7 rounded-[24px] p-6 border flex flex-col justify-between ${cardSurface}`}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <h2 className="text-base font-semibold">Revenue</h2>
              <span className={`text-xs ${isDark ? "text-zinc-500" : "text-zinc-400"}`}>
                This month vs last
              </span>
            </div>
            <Link
              to="/public/orders"
              className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform hover:scale-105 ${
                isDark ? "bg-white text-[#111214]" : "bg-[#111827] text-white"
              }`}
            >
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="flex items-end gap-4 h-52 pt-8">
            {/* Y-Axis Ticks */}
            <div
              className={`hidden sm:flex flex-col justify-between h-full text-[10px] pb-6 ${
                isDark ? "text-zinc-500" : "text-zinc-400"
              }`}
            >
              <span>₹25,000</span>
              <span>₹20,000</span>
              <span>₹15,000</span>
              <span>₹10,000</span>
              <span>₹5,000</span>
              <span>₹0</span>
            </div>

            {/* Bars */}
            <div className="flex-1 flex items-end justify-between gap-2.5 sm:gap-4 h-full">
              {MONTHLY_REVENUE.map((item, idx) => {
                const heightPct = Math.min(100, Math.round((item.value / 22000) * 100));
                const isSelected = activeBarIdx === idx;

                return (
                  <div
                    key={item.label}
                    onMouseEnter={() => setActiveBarIdx(idx)}
                    className="flex-1 flex flex-col items-center gap-2.5 h-full justify-end cursor-pointer group"
                  >
                    <div className="relative w-full flex justify-center items-end h-full">
                      {isSelected && (
                        <span
                          className={`absolute -top-7 px-2 py-0.5 rounded-md text-[10px] font-semibold whitespace-nowrap shadow-md ${
                            isDark
                              ? "bg-[#262830] text-white border border-white/10"
                              : "bg-zinc-900 text-white"
                          }`}
                        >
                          ₹{item.value.toLocaleString("en-IN")}
                        </span>
                      )}
                      <div
                        style={{ height: `${heightPct}%` }}
                        className={`w-full max-w-[42px] rounded-xl transition-all duration-300 ${
                          isSelected
                            ? "bg-[#5B84FF] shadow-lg shadow-[#5B84FF]/30"
                            : "bg-[#6C92FF]/85 group-hover:bg-[#5B84FF]"
                        }`}
                      />
                    </div>
                    <span
                      className={`text-[10px] font-medium ${
                        isDark ? "text-zinc-500" : "text-zinc-400"
                      }`}
                    >
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bento Row: 2 Operational Status Cards + Sales by Category Donut */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        {/* Left Two Operational Cards */}
        <div className="xl:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link
            to="/public/orders"
            className={`rounded-[24px] p-6 border flex flex-col justify-between transition-transform hover:-translate-y-0.5 ${cardSurface}`}
          >
            <div
              className={`w-9 h-9 rounded-full flex items-center justify-center ${
                isDark ? "bg-white/[0.06] text-zinc-200" : "bg-zinc-100 text-zinc-800"
              }`}
            >
              <Check className="w-4 h-4" />
            </div>

            <div className="mt-8">
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold">{orders.length}</span>
                <span className="text-sm font-medium opacity-80">orders</span>
              </div>
              <p className={`text-xs mt-1.5 ${isDark ? "text-zinc-400" : "text-zinc-500"}`}>
                <span className="text-[#F4A27E] font-medium">{awaitingOrders} orders</span> are
                awaiting confirmation.
              </p>
            </div>
          </Link>

          <Link
            to="/public/tables"
            className={`rounded-[24px] p-6 border flex flex-col justify-between relative overflow-hidden transition-transform hover:-translate-y-0.5 ${cardSurface}`}
          >
            <div className="flex items-center justify-between">
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center ${
                  isDark ? "bg-white/[0.06] text-zinc-200" : "bg-zinc-100 text-zinc-800"
                }`}
              >
                <UserCheck className="w-4 h-4" />
              </div>
              <span
                className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  isDark ? "bg-white text-[#111214]" : "bg-[#111827] text-white"
                }`}
              >
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>

            <div className="mt-8">
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold">{activeReservations}</span>
                <span className="text-sm font-medium opacity-80">reservations</span>
              </div>
              <p className={`text-xs mt-1.5 ${isDark ? "text-zinc-400" : "text-zinc-500"}`}>
                <span className="text-[#F4A27E] font-medium">
                  {activeReservations} guests
                </span>{" "}
                scheduled for dining.
              </p>
            </div>
          </Link>
        </div>

        {/* Right Sales by Category Donut Chart */}
        <div className={`xl:col-span-7 rounded-[24px] p-6 border ${cardSurface}`}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <h2 className="text-base font-semibold">Sales by Category</h2>
              <span className={`text-xs ${isDark ? "text-zinc-500" : "text-zinc-400"}`}>
                This month vs last
              </span>
            </div>
            <Link
              to="/public/categories"
              className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform hover:scale-105 ${
                isDark ? "bg-white text-[#111214]" : "bg-[#111827] text-white"
              }`}
            >
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-8 pt-2">
            {/* Donut SVG */}
            <div className="relative w-36 h-36 shrink-0 flex items-center justify-center">
              <svg className="w-36 h-36 -rotate-90" viewBox="0 0 136 136">
                {catStats.map((cat) => {
                  const fraction = cat.count / totalDishesCount;
                  const dashArray = `${fraction * circumference} ${circumference}`;
                  const dashOffset = -accumulatedFraction * circumference;
                  accumulatedFraction += fraction;

                  return (
                    <circle
                      key={cat.name}
                      cx="68"
                      cy="68"
                      r={radius}
                      fill="transparent"
                      stroke={cat.color}
                      strokeWidth="18"
                      strokeDasharray={dashArray}
                      strokeDashoffset={dashOffset}
                    />
                  );
                })}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-lg font-bold">{dishes.length}</span>
                <span className={`text-[10px] ${isDark ? "text-zinc-400" : "text-zinc-500"}`}>
                  Items
                </span>
              </div>
            </div>

            {/* Legend */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 flex-1 w-full">
              {catStats.map((cat) => (
                <div key={cat.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: cat.color }}
                    />
                    <span className={isDark ? "text-zinc-300" : "text-zinc-700"}>{cat.name}</span>
                  </div>
                  <span className={`font-semibold ${isDark ? "text-zinc-400" : "text-zinc-500"}`}>
                    {cat.count} dishes
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
