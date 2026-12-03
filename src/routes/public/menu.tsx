import { createFileRoute } from "@tanstack/react-router";
import { Clock, Edit3, Plus, Search, Trash2, X } from "lucide-react";
import { useState } from "react";
import { useAdmin } from "../../context/AdminContext";
import type { Dishes } from "../../types/dishes";
import { toast } from "sonner";

export const Route = createFileRoute("/public/menu")({
  component: MenuManagementPage,
});

function MenuManagementPage() {
  const { theme, dishes, categories, addDish, updateDish, deleteDish, globalSearch } = useAdmin();
  const isDark = theme === "dark";

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [dietFilter, setDietFilter] = useState("All");
  const [localSearch, setLocalSearch] = useState("");
  const [editingDish, setEditingDish] = useState<Dishes | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form states
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Indian");
  const [price, setPrice] = useState("350");
  const [discount, setDiscount] = useState("0");
  const [foodType, setFoodType] = useState("Veg");
  const [itemCount, setItemCount] = useState("1 Bowl");
  const [cookTime, setCookTime] = useState(20);
  const [image, setImage] = useState(
    "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=900&q=80"
  );
  const [description, setDescription] = useState("");

  const query = (localSearch || globalSearch).toLowerCase();

  const filteredDishes = dishes.filter((d) => {
    const matchesSearch =
      d.name.toLowerCase().includes(query) || d.description.toLowerCase().includes(query);
    const matchesCat = selectedCategory === "All" || d.category === selectedCategory;
    const matchesDiet = dietFilter === "All" || d.food_type === dietFilter;
    return matchesSearch && matchesCat && matchesDiet;
  });

  const openCreateModal = () => {
    setEditingDish(null);
    setName("");
    setCategory(categories[0]?.name || "Indian");
    setPrice("350");
    setDiscount("0");
    setFoodType("Veg");
    setItemCount("1 Portion");
    setCookTime(20);
    setImage(
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=80"
    );
    setDescription("");
    setIsModalOpen(true);
  };

  const openEditModal = (dish: Dishes) => {
    setEditingDish(dish);
    setName(dish.name);
    setCategory(dish.category);
    setPrice(dish.price);
    setDiscount(dish.discount);
    setFoodType(dish.food_type);
    setItemCount(dish.itemCount);
    setCookTime(dish.cook_time);
    setImage(dish.image);
    setDescription(dish.description);
    setIsModalOpen(true);
  };

  const handleSaveDish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    if (editingDish) {
      updateDish(editingDish.id, {
        name,
        category,
        price,
        discount,
        food_type: foodType,
        itemCount,
        cook_time: Number(cookTime),
        image,
        description,
      });
      toast.success(`Updated "${name}"`);
    } else {
      addDish({
        name,
        category,
        price,
        discount,
        food_type: foodType,
        itemCount,
        cook_time: Number(cookTime),
        image,
        image_url: image,
        description,
        is_available: true,
      });
      toast.success(`Added "${name}" to menu`);
    }
    setIsModalOpen(false);
  };

  const cardSurface = isDark
    ? "bg-[#18191D] border-white/[0.06]"
    : "bg-white border-black/[0.06] shadow-xs";

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-[28px] font-semibold tracking-tight">
            Menu &amp; Dishes
          </h1>
          <p className={`text-xs sm:text-sm mt-1 ${isDark ? "text-zinc-400" : "text-zinc-500"}`}>
            Manage availability, pricing, and dishes across {categories.length} cuisines.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold cursor-pointer self-start sm:self-auto transition-transform active:scale-95 ${
            isDark
              ? "bg-[#F5F6F8] text-[#111214] hover:bg-white"
              : "bg-[#141518] text-white hover:bg-zinc-800"
          }`}
        >
          <Plus className="w-4 h-4" />
          Add New Dish
        </button>
      </div>

      {/* Category & Diet Filter Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {["All", ...categories.map((c) => c.name)].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? "bg-[#5B84FF] text-white"
                  : isDark
                  ? "bg-[#18191D] text-zinc-400 hover:text-white border border-white/[0.06]"
                  : "bg-white text-zinc-600 hover:text-zinc-900 border border-black/[0.06]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          <div
            className={`flex items-center gap-2 px-3.5 py-2 rounded-full border w-56 ${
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
              placeholder="Filter dishes..."
              className="bg-transparent text-xs outline-none w-full"
            />
          </div>

          <select
            value={dietFilter}
            onChange={(e) => setDietFilter(e.target.value)}
            className={`px-3 py-2 rounded-full text-xs border outline-none cursor-pointer ${
              isDark
                ? "bg-[#18191D] border-white/[0.08] text-zinc-200"
                : "bg-white border-black/[0.08] text-zinc-700"
            }`}
          >
            <option value="All">Veg &amp; Non-Veg</option>
            <option value="Veg">Veg Only</option>
            <option value="Non-Veg">Non-Veg Only</option>
          </select>
        </div>
      </div>

      {/* Dishes Bento Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {filteredDishes.map((dish) => (
          <div
            key={dish.id}
            className={`rounded-3xl border overflow-hidden flex flex-col justify-between transition-all ${cardSurface} ${
              !dish.is_available ? "opacity-60" : ""
            }`}
          >
            <div>
              <div className="relative h-44 w-full overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute top-3 left-3 flex items-center gap-1.5">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold backdrop-blur-md ${
                      dish.food_type === "Veg"
                        ? "bg-emerald-500/85 text-white"
                        : "bg-rose-500/85 text-white"
                    }`}
                  >
                    {dish.food_type}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-black/65 text-white backdrop-blur-md">
                    {dish.category}
                  </span>
                </div>
              </div>

              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold text-sm leading-snug">{dish.name}</h3>
                  <span className="font-bold text-sm text-[#5B84FF] shrink-0">
                    ₹{dish.price}
                  </span>
                </div>
                <p
                  className={`text-xs mt-1.5 line-clamp-2 ${
                    isDark ? "text-zinc-400" : "text-zinc-500"
                  }`}
                >
                  {dish.description}
                </p>
              </div>
            </div>

            <div
              className={`px-4 py-3 border-t flex items-center justify-between text-xs ${
                isDark ? "border-white/[0.06]" : "border-black/[0.06]"
              }`}
            >
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    updateDish(dish.id, { is_available: !dish.is_available });
                    toast.info(
                      `${dish.name} marked ${!dish.is_available ? "In Stock" : "Sold Out"}`
                    );
                  }}
                  className={`px-2.5 py-1 rounded-full text-[10px] font-semibold cursor-pointer ${
                    dish.is_available
                      ? "bg-emerald-500/15 text-emerald-400"
                      : "bg-zinc-500/20 text-zinc-400"
                  }`}
                >
                  {dish.is_available ? "Available" : "Sold Out"}
                </button>
                <span className="flex items-center gap-1 text-[11px] opacity-60">
                  <Clock className="w-3 h-3" />
                  {dish.cook_time}m
                </span>
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => openEditModal(dish)}
                  className="p-1.5 rounded-lg hover:bg-white/10 text-zinc-400 hover:text-white cursor-pointer"
                  title="Edit Dish"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => {
                    deleteDish(dish.id);
                    toast.error(`Deleted ${dish.name}`);
                  }}
                  className="p-1.5 rounded-lg hover:bg-rose-500/10 text-zinc-400 hover:text-rose-400 cursor-pointer"
                  title="Delete Dish"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Create / Edit Dish Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div
            className={`w-full max-w-lg rounded-3xl p-6 border ${
              isDark ? "bg-[#18191D] border-white/10 text-white" : "bg-white border-black/10 text-zinc-900"
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">
                {editingDish ? "Edit Dish" : "Add New Dish"}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-full hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveDish} className="space-y-3.5 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block mb-1 opacity-75">Dish Name</label>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rogan Josh"
                    className={`w-full px-3.5 py-2.5 rounded-xl border outline-none ${
                      isDark ? "bg-[#121316] border-white/10" : "bg-zinc-50 border-black/10"
                    }`}
                  />
                </div>
                <div>
                  <label className="block mb-1 opacity-75">Category</label>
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

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block mb-1 opacity-75">Price (₹)</label>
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
                  <label className="block mb-1 opacity-75">Food Type</label>
                  <select
                    value={foodType}
                    onChange={(e) => setFoodType(e.target.value)}
                    className={`w-full px-3.5 py-2.5 rounded-xl border outline-none ${
                      isDark ? "bg-[#121316] border-white/10" : "bg-zinc-50 border-black/10"
                    }`}
                  >
                    <option value="Veg">Veg</option>
                    <option value="Non-Veg">Non-Veg</option>
                  </select>
                </div>
                <div>
                  <label className="block mb-1 opacity-75">Cook Time (mins)</label>
                  <input
                    type="number"
                    value={cookTime}
                    onChange={(e) => setCookTime(Number(e.target.value))}
                    className={`w-full px-3.5 py-2.5 rounded-xl border outline-none ${
                      isDark ? "bg-[#121316] border-white/10" : "bg-zinc-50 border-black/10"
                    }`}
                  />
                </div>
              </div>

              <div>
                <label className="block mb-1 opacity-75">Image URL</label>
                <input
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  className={`w-full px-3.5 py-2.5 rounded-xl border outline-none ${
                    isDark ? "bg-[#121316] border-white/10" : "bg-zinc-50 border-black/10"
                  }`}
                />
              </div>

              <div>
                <label className="block mb-1 opacity-75">Description</label>
                <textarea
                  rows={2}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className={`w-full px-3.5 py-2.5 rounded-xl border outline-none ${
                    isDark ? "bg-[#121316] border-white/10" : "bg-zinc-50 border-black/10"
                  }`}
                />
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
                  {editingDish ? "Update Dish" : "Add Dish"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
