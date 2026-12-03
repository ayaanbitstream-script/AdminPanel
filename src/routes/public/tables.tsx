import { createFileRoute } from "@tanstack/react-router";
import { Calendar, Clock, Plus, Users, X } from "lucide-react";
import { useState } from "react";
import { useAdmin } from "../../context/AdminContext";
import type { TableReservation } from "../../types/table";
import { toast } from "sonner";

export const Route = createFileRoute("/public/tables")({
  component: TableReservationsPage,
});

const TIER_STYLES = {
  Silver: "bg-zinc-500/20 text-zinc-300 border-zinc-500/30",
  Gold: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  VIP: "bg-purple-500/20 text-purple-400 border-purple-500/30",
};

function TableReservationsPage() {
  const { theme, tables, bookings, updateBookingStatus, addBooking } = useAdmin();
  const isDark = theme === "dark";

  const [tierFilter, setTierFilter] = useState("All");
  const [isModalOpen, setIsModalOpen] = useState(false);

  // New Booking Form
  const [guestName, setGuestName] = useState("");
  const [phone, setPhone] = useState("+91 ");
  const [email, setEmail] = useState("");
  const [tableNumber, setTableNumber] = useState(301);
  const [guests, setGuests] = useState(4);
  const [date, setDate] = useState("2026-12-03");
  const [time, setTime] = useState("20:30");

  const filteredTables = tables.filter(
    (t) => tierFilter === "All" || t.type === tierFilter
  );

  const handleCreateBooking = (e: React.FormEvent) => {
    e.preventDefault();
    const chosenTable = tables.find((t) => t.table_number === Number(tableNumber));
    addBooking({
      guestName,
      phone,
      email: email || "guest@saffronandsalt.in",
      tableNumber: Number(tableNumber),
      tableType: chosenTable?.type || "Gold",
      guests: Number(guests),
      date,
      time,
      status: "Confirmed",
    });
    toast.success(`Table #${tableNumber} reserved for ${guestName}`);
    setGuestName("");
    setIsModalOpen(false);
  };

  const cardSurface = isDark
    ? "bg-[#18191D] border-white/[0.06]"
    : "bg-white border-black/[0.06] shadow-xs";

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-[28px] font-semibold tracking-tight">
            Tables &amp; Reservations
          </h1>
          <p className={`text-xs sm:text-sm mt-1 ${isDark ? "text-zinc-400" : "text-zinc-500"}`}>
            Live Silver, Gold &amp; VIP floor inventory and guest bookings.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold cursor-pointer self-start sm:self-auto ${
            isDark
              ? "bg-[#F5F6F8] text-[#111214] hover:bg-white"
              : "bg-[#141518] text-white hover:bg-zinc-800"
          }`}
        >
          <Plus className="w-4 h-4" />
          New Reservation
        </button>
      </div>

      {/* Floor Inventory Filter */}
      <div className="flex items-center gap-2">
        {["All", "Silver", "Gold", "VIP"].map((tier) => (
          <button
            key={tier}
            onClick={() => setTierFilter(tier)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium cursor-pointer ${
              tierFilter === tier
                ? "bg-[#5B84FF] text-white"
                : isDark
                ? "bg-[#18191D] text-zinc-400 border border-white/[0.06]"
                : "bg-white text-zinc-600 border border-black/[0.06]"
            }`}
          >
            {tier}
          </button>
        ))}
      </div>

      {/* Tables Floor Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredTables.map((table) => {
          const activeBooking = bookings.find(
            (b) =>
              b.tableNumber === table.table_number &&
              (b.status === "Confirmed" || b.status === "Seated")
          );

          return (
            <div
              key={table.id}
              className={`rounded-3xl border overflow-hidden flex items-center gap-4 p-3.5 ${cardSurface}`}
            >
              <img
                src={table.image}
                alt={`Table ${table.table_number}`}
                className="w-20 h-20 rounded-2xl object-cover shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-sm">Table #{table.table_number}</span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                      TIER_STYLES[table.type]
                    }`}
                  >
                    {table.type}
                  </span>
                </div>
                <div className={`text-xs mt-1 flex items-center gap-1.5 ${isDark ? "text-zinc-400" : "text-zinc-500"}`}>
                  <Users className="w-3.5 h-3.5" />
                  <span>{table.seats} Seats</span>
                </div>
                <div className="mt-2">
                  {activeBooking ? (
                    <span className="text-[11px] font-medium text-[#F4A27E] truncate block">
                      {activeBooking.status}: {activeBooking.guestName} ({activeBooking.time})
                    </span>
                  ) : (
                    <span className="text-[11px] font-medium text-emerald-400">
                      Available for walk-in
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Upcoming Reservations Table */}
      <div className={`rounded-3xl border overflow-hidden ${cardSurface}`}>
        <div className="p-5 border-b border-white/[0.06] flex items-center justify-between">
          <h2 className="text-base font-semibold">Reservation Schedule</h2>
          <span className="text-xs opacity-60">{bookings.length} bookings</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr
                className={`text-[11px] uppercase tracking-wider border-b ${
                  isDark
                    ? "border-white/[0.06] text-zinc-500"
                    : "border-black/[0.06] text-zinc-400"
                }`}
              >
                <th className="py-3.5 px-5 font-medium">Booking ID</th>
                <th className="py-3.5 px-4 font-medium">Guest</th>
                <th className="py-3.5 px-4 font-medium">Table</th>
                <th className="py-3.5 px-4 font-medium">Party</th>
                <th className="py-3.5 px-4 font-medium">Date &amp; Time</th>
                <th className="py-3.5 px-5 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              {bookings.map((bk) => (
                <tr key={bk.id}>
                  <td className="py-4 px-5 font-semibold">{bk.id}</td>
                  <td className="py-4 px-4">
                    <div className="font-medium">{bk.guestName}</div>
                    <div className="text-[11px] opacity-60">{bk.phone}</div>
                  </td>
                  <td className="py-4 px-4">
                    Table #{bk.tableNumber}{" "}
                    <span className="opacity-60">({bk.tableType})</span>
                  </td>
                  <td className="py-4 px-4">{bk.guests} Guests</td>
                  <td className="py-4 px-4 whitespace-nowrap">
                    <span className="inline-flex items-center gap-1 mr-2">
                      <Calendar className="w-3 h-3 opacity-60" />
                      {bk.date}
                    </span>
                    <span className="inline-flex items-center gap-1 opacity-75">
                      <Clock className="w-3 h-3 opacity-60" />
                      {bk.time}
                    </span>
                  </td>
                  <td className="py-4 px-5">
                    <select
                      value={bk.status}
                      onChange={(e) => {
                        updateBookingStatus(
                          bk.id,
                          e.target.value as TableReservation["status"]
                        );
                        toast.success(`Booking ${bk.id} updated to ${e.target.value}`);
                      }}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border outline-none cursor-pointer ${
                        isDark
                          ? "bg-[#22242A] border-white/10 text-zinc-200"
                          : "bg-zinc-100 border-black/10 text-zinc-800"
                      }`}
                    >
                      <option value="Confirmed">Confirmed</option>
                      <option value="Seated">Seated</option>
                      <option value="Completed">Completed</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Reservation Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div
            className={`w-full max-w-md rounded-3xl p-6 border ${
              isDark ? "bg-[#18191D] border-white/10 text-white" : "bg-white border-black/10 text-zinc-900"
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Book a Table</h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-full hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateBooking} className="space-y-3.5 text-xs">
              <div>
                <label className="block mb-1 opacity-75">Guest Full Name</label>
                <input
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="e.g. Kritika Verma"
                  className={`w-full px-3.5 py-2.5 rounded-xl border outline-none ${
                    isDark ? "bg-[#121316] border-white/10" : "bg-zinc-50 border-black/10"
                  }`}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block mb-1 opacity-75">Phone Number</label>
                  <input
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className={`w-full px-3.5 py-2.5 rounded-xl border outline-none ${
                      isDark ? "bg-[#121316] border-white/10" : "bg-zinc-50 border-black/10"
                    }`}
                  />
                </div>
                <div>
                  <label className="block mb-1 opacity-75">Assign Table</label>
                  <select
                    value={tableNumber}
                    onChange={(e) => setTableNumber(Number(e.target.value))}
                    className={`w-full px-3.5 py-2.5 rounded-xl border outline-none ${
                      isDark ? "bg-[#121316] border-white/10" : "bg-zinc-50 border-black/10"
                    }`}
                  >
                    {tables.map((t) => (
                      <option key={t.id} value={t.table_number}>
                        #{t.table_number} ({t.type} - {t.seats} Seats)
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block mb-1 opacity-75">Guests</label>
                  <input
                    type="number"
                    min={1}
                    max={12}
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className={`w-full px-3.5 py-2.5 rounded-xl border outline-none ${
                      isDark ? "bg-[#121316] border-white/10" : "bg-zinc-50 border-black/10"
                    }`}
                  />
                </div>
                <div>
                  <label className="block mb-1 opacity-75">Date</label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className={`w-full px-3 py-2.5 rounded-xl border outline-none ${
                      isDark ? "bg-[#121316] border-white/10" : "bg-zinc-50 border-black/10"
                    }`}
                  />
                </div>
                <div>
                  <label className="block mb-1 opacity-75">Time</label>
                  <input
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className={`w-full px-3 py-2.5 rounded-xl border outline-none ${
                      isDark ? "bg-[#121316] border-white/10" : "bg-zinc-50 border-black/10"
                    }`}
                  />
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
                  Confirm Table
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
