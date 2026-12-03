import { createFileRoute } from "@tanstack/react-router";
import { Download, Plus, Search, SlidersHorizontal, Trash2, X } from "lucide-react";
import { useState } from "react";
import { useAdmin } from "../../context/AdminContext";
import type { OrderStatus } from "../../types/cart";
import { toast } from "sonner";

export const Route = createFileRoute("/public/orders")({
  component: OrdersManagementPage,
});

const STATUS_PILL_STYLES: Record<OrderStatus, string> = {
  New: "bg-[#6C92FF]/20 text-[#6C92FF] border-[#6C92FF]/30",
  Awaiting: "bg-[#F4A27E]/20 text-[#F4A27E] border-[#F4A27E]/30",
  "On way": "bg-[#F7D774]/20 text-[#E5B842] border-[#F7D774]/30",
  Delivered: "bg-[#6EE7B7]/20 text-[#34D399] border-[#6EE7B7]/30",
  Cancelled: "bg-rose-500/20 text-rose-400 border-rose-500/30",
};

function OrdersManagementPage() {
  const { theme, orders, updateOrderStatus, addOrder, deleteOrder, globalSearch, categories } =
    useAdmin();
  const isDark = theme === "dark";

  const [localSearch, setLocalSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [categoryFilter, setCategoryFilter] = useState<string>("All");
  const [paymentFilter, setPaymentFilter] = useState<string>("All");
  const [sortAsc, setSortAsc] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Add Order Form State
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("+91 ");
  const [category, setCategory] = useState("Indian");
  const [itemsSummary, setItemsSummary] = useState("");
  const [price, setPrice] = useState("480");
  const [payment, setPayment] = useState<"UPI" | "Card" | "Cash" | "NetBanking">("UPI");

  const combinedQuery = (localSearch || globalSearch).toLowerCase();

  const filteredOrders = orders
    .filter((o) => {
      const matchesText =
        o.orderNumber.toLowerCase().includes(combinedQuery) ||
        o.customerName.toLowerCase().includes(combinedQuery) ||
        o.itemsSummary.toLowerCase().includes(combinedQuery);
      const matchesStatus = statusFilter === "All" || o.status === statusFilter;
      const matchesCategory = categoryFilter === "All" || o.category === categoryFilter;
      const matchesPayment = paymentFilter === "All" || o.payment === paymentFilter;
      return matchesText && matchesStatus && matchesCategory && matchesPayment;
    })
    .sort((a, b) => (sortAsc ? a.price - b.price : b.price - a.price));

  const counts = {
    New: orders.filter((o) => o.status === "New").length,
    Awaiting: orders.filter((o) => o.status === "Awaiting").length,
    "On way": orders.filter((o) => o.status === "On way").length,
    Delivered: orders.filter((o) => o.status === "Delivered").length,
  };

  const handleAddOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !itemsSummary.trim()) return;
    addOrder({
      customerName,
      customerPhone,
      category,
      itemsSummary,
      price: Number(price) || 350,
      payment,
      status: "New",
    });
    toast.success(`New order created for ${customerName}`);
    setCustomerName("");
    setItemsSummary("");
    setIsModalOpen(false);
  };

  const handleExportCSV = () => {
    const csvRows = [
      ["Order Number", "Customer", "Phone", "Category", "Price (INR)", "Date", "Payment", "Status"].join(","),
      ...filteredOrders.map((o) =>
        [
          o.orderNumber,
          `"${o.customerName}"`,
          `"${o.customerPhone}"`,
          o.category,
          o.price,
          o.date,
          o.payment,
          o.status,
        ].join(",")
      ),
    ];
    const blob = new Blob([csvRows.join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "saffron-and-salt-orders.csv";
    a.click();
    toast.success("Orders exported to CSV");
  };

  const cardSurface = isDark
    ? "bg-[#18191D] border-white/[0.06]"
    : "bg-white border-black/[0.06] shadow-xs";

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl sm:text-[28px] font-semibold tracking-tight">Order list</h1>
      </div>

      {/* 4 Pastel-Capped Status KPI Cards (Exact Reference Styling) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: "New orders",
            key: "New",
            count: counts.New,
            capClass: "bg-[#8AB4F8] text-[#111214]",
            badge: "-2.67%",
            badgeClass: "bg-[#F4A27E]/30 text-[#F4A27E]",
          },
          {
            label: "Await accepting orders",
            key: "Awaiting",
            count: counts.Awaiting,
            capClass: "bg-[#F4A27E] text-[#111214]",
            badge: "+2.67%",
            badgeClass: "bg-[#6EE7B7] text-[#064E3B]",
          },
          {
            label: "On way orders",
            key: "On way",
            count: counts["On way"],
            capClass: "bg-[#F7D774] text-[#111214]",
            badge: "-2.67%",
            badgeClass: "bg-[#F4A27E]/30 text-[#F4A27E]",
          },
          {
            label: "Delivered orders",
            key: "Delivered",
            count: counts.Delivered,
            capClass: "bg-[#8CE0A3] text-[#111214]",
            badge: "+2.67%",
            badgeClass: "bg-[#6EE7B7] text-[#064E3B]",
          },
        ].map((stat) => {
          const isSelected = statusFilter === stat.key;
          return (
            <button
              key={stat.key}
              onClick={() => setStatusFilter(isSelected ? "All" : stat.key)}
              className={`rounded-2xl overflow-hidden text-left border transition-all cursor-pointer ${
                isSelected ? "ring-2 ring-[#5B84FF] scale-[1.01]" : ""
              } ${cardSurface}`}
            >
              <div className={`px-4 py-2 text-xs font-semibold ${stat.capClass}`}>
                {stat.label}
              </div>
              <div className="p-4 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="text-2xl font-bold">{stat.count}</span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${stat.badgeClass}`}>
                      {stat.badge}
                    </span>
                  </div>
                  <p className={`text-[11px] mt-1 ${isDark ? "text-zinc-500" : "text-zinc-400"}`}>
                    Than last week
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Filter & Action Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-3 flex-wrap">
          <div
            className={`flex items-center gap-2 px-3.5 py-2 rounded-full border w-64 ${
              isDark
                ? "bg-[#18191D] border-white/[0.08] text-zinc-200"
                : "bg-white border-black/[0.08] text-zinc-800"
            }`}
          >
            <Search className="w-3.5 h-3.5 text-zinc-400" />
            <input
              type="text"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              placeholder="Search orders..."
              className="bg-transparent text-xs outline-none w-full"
            />
          </div>

          <span className={`text-xs ${isDark ? "text-zinc-500" : "text-zinc-400"}`}>
            {filteredOrders.length} orders
          </span>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={handleExportCSV}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium border cursor-pointer ${
              isDark
                ? "bg-[#18191D] border-white/[0.08] text-zinc-300 hover:bg-white/5"
                : "bg-white border-black/[0.08] text-zinc-700 hover:bg-zinc-50"
            }`}
          >
            <Download className="w-3.5 h-3.5" />
            Export
          </button>

          <button
            onClick={() => setSortAsc((p) => !p)}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium border cursor-pointer ${
              isDark
                ? "bg-[#18191D] border-white/[0.08] text-zinc-300 hover:bg-white/5"
                : "bg-white border-black/[0.08] text-zinc-700 hover:bg-zinc-50"
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Sort: {sortAsc ? "Price Low-High" : "Price High-Low"}
          </button>

          <button
            onClick={() => setIsModalOpen(true)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold cursor-pointer transition-transform active:scale-95 ${
              isDark
                ? "bg-[#F5F6F8] text-[#111214] hover:bg-white"
                : "bg-[#141518] text-white hover:bg-zinc-800"
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            Add order
          </button>
        </div>
      </div>

      {/* Filter Pills Row (Matching Reference Category/Payment Chips) */}
      <div className="flex items-center gap-2 flex-wrap">
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className={`px-3 py-1.5 rounded-full text-xs border outline-none cursor-pointer ${
            isDark
              ? "bg-[#18191D] border-white/[0.08] text-zinc-300"
              : "bg-white border-black/[0.08] text-zinc-700"
          }`}
        >
          <option value="All">All Cuisines</option>
          {categories.map((c) => (
            <option key={c.id} value={c.name}>
              {c.name}
            </option>
          ))}
        </select>

        <select
          value={paymentFilter}
          onChange={(e) => setPaymentFilter(e.target.value)}
          className={`px-3 py-1.5 rounded-full text-xs border outline-none cursor-pointer ${
            isDark
              ? "bg-[#18191D] border-white/[0.08] text-zinc-300"
              : "bg-white border-black/[0.08] text-zinc-700"
          }`}
        >
          <option value="All">All Payments</option>
          <option value="UPI">UPI</option>
          <option value="Card">Card</option>
          <option value="Cash">Cash</option>
        </select>

        {(statusFilter !== "All" || categoryFilter !== "All" || paymentFilter !== "All") && (
          <button
            onClick={() => {
              setStatusFilter("All");
              setCategoryFilter("All");
              setPaymentFilter("All");
            }}
            className="text-xs text-[#6C92FF] hover:underline px-2 cursor-pointer"
          >
            Clear all filters
          </button>
        )}
      </div>

      {/* Orders Data Table */}
      <div className={`rounded-3xl border overflow-hidden ${cardSurface}`}>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr
                className={`text-[11px] uppercase tracking-wider border-b ${
                  isDark
                    ? "border-white/[0.06] text-zinc-500"
                    : "border-black/[0.06] text-zinc-400"
                }`}
              >
                <th className="py-4 px-5 font-medium">Order Number</th>
                <th className="py-4 px-4 font-medium">Customer</th>
                <th className="py-4 px-4 font-medium">Category &amp; Items</th>
                <th className="py-4 px-4 font-medium">Price</th>
                <th className="py-4 px-4 font-medium">Date</th>
                <th className="py-4 px-4 font-medium">Payment</th>
                <th className="py-4 px-4 font-medium">Status</th>
                <th className="py-4 px-5 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04] text-xs">
              {filteredOrders.map((order) => (
                <tr
                  key={order.id}
                  className={`transition-colors ${
                    isDark ? "hover:bg-white/[0.02]" : "hover:bg-zinc-50/80"
                  }`}
                >
                  <td className="py-4 px-5 font-semibold whitespace-nowrap">
                    {order.orderNumber}
                  </td>
                  <td className="py-4 px-4">
                    <div className="font-medium">{order.customerName}</div>
                    <div className={`text-[11px] ${isDark ? "text-zinc-500" : "text-zinc-400"}`}>
                      {order.customerPhone}
                    </div>
                  </td>
                  <td className="py-4 px-4 max-w-[260px]">
                    <span className="font-medium">{order.category}</span>
                    <p className={`text-[11px] truncate ${isDark ? "text-zinc-400" : "text-zinc-500"}`}>
                      {order.itemsSummary}
                    </p>
                  </td>
                  <td className="py-4 px-4 font-semibold whitespace-nowrap">
                    ₹ {order.price.toLocaleString("en-IN")}
                  </td>
                  <td className={`py-4 px-4 whitespace-nowrap ${isDark ? "text-zinc-400" : "text-zinc-500"}`}>
                    {order.date}
                  </td>
                  <td className="py-4 px-4">{order.payment}</td>
                  <td className="py-4 px-4">
                    <select
                      value={order.status}
                      onChange={(e) => {
                        updateOrderStatus(order.id, e.target.value as OrderStatus);
                        toast.success(`Order ${order.orderNumber} marked as ${e.target.value}`);
                      }}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border outline-none cursor-pointer ${
                        STATUS_PILL_STYLES[order.status]
                      }`}
                    >
                      <option value="New" className="bg-zinc-900 text-white">New</option>
                      <option value="Awaiting" className="bg-zinc-900 text-white">Awaiting</option>
                      <option value="On way" className="bg-zinc-900 text-white">On way</option>
                      <option value="Delivered" className="bg-zinc-900 text-white">Delivered</option>
                      <option value="Cancelled" className="bg-zinc-900 text-white">Cancelled</option>
                    </select>
                  </td>
                  <td className="py-4 px-5 text-right">
                    <button
                      onClick={() => {
                        deleteOrder(order.id);
                        toast.info(`Removed order ${order.orderNumber}`);
                      }}
                      className="p-1.5 rounded-lg text-zinc-500 hover:text-rose-400 transition-colors cursor-pointer"
                      title="Delete Order"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Order Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div
            className={`w-full max-w-md rounded-3xl p-6 border ${
              isDark ? "bg-[#18191D] border-white/10 text-white" : "bg-white border-black/10 text-zinc-900"
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Create Manual Order</h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-full hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddOrder} className="space-y-3.5 text-xs">
              <div>
                <label className="block mb-1 opacity-75">Customer Name</label>
                <input
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Aryan Verma"
                  className={`w-full px-3.5 py-2.5 rounded-xl border outline-none ${
                    isDark ? "bg-[#121316] border-white/10" : "bg-zinc-50 border-black/10"
                  }`}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block mb-1 opacity-75">Phone</label>
                  <input
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className={`w-full px-3.5 py-2.5 rounded-xl border outline-none ${
                      isDark ? "bg-[#121316] border-white/10" : "bg-zinc-50 border-black/10"
                    }`}
                  />
                </div>
                <div>
                  <label className="block mb-1 opacity-75">Cuisine Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className={`w-full px-3.5 py-2.5 rounded-xl border outline-none ${
                      isDark ? "bg-[#121316] border-white/10" : "bg-zinc-50 border-black/10"
                    }`}
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block mb-1 opacity-75">Ordered Dishes</label>
                <input
                  required
                  value={itemsSummary}
                  onChange={(e) => setItemsSummary(e.target.value)}
                  placeholder="e.g. Butter Chicken (1), Garlic Naan (2)"
                  className={`w-full px-3.5 py-2.5 rounded-xl border outline-none ${
                    isDark ? "bg-[#121316] border-white/10" : "bg-zinc-50 border-black/10"
                  }`}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block mb-1 opacity-75">Total Amount (₹)</label>
                  <input
                    type="number"
                    required
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className={`w-full px-3.5 py-2.5 rounded-xl border outline-none ${
                      isDark ? "bg-[#121316] border-white/10" : "bg-zinc-50 border-black/10"
                    }`}
                  />
                </div>
                <div>
                  <label className="block mb-1 opacity-75">Payment Method</label>
                  <select
                    value={payment}
                    onChange={(e) => setPayment(e.target.value as "UPI" | "Card" | "Cash")}
                    className={`w-full px-3.5 py-2.5 rounded-xl border outline-none ${
                      isDark ? "bg-[#121316] border-white/10" : "bg-zinc-50 border-black/10"
                    }`}
                  >
                    <option value="UPI">UPI</option>
                    <option value="Card">Card</option>
                    <option value="Cash">Cash</option>
                  </select>
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-full border border-white/10 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full bg-[#5B84FF] text-white font-semibold cursor-pointer"
                >
                  Save Order
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
