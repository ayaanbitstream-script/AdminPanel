import { createFileRoute } from "@tanstack/react-router";
import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { useAdmin } from "../../context/AdminContext";
import { toast } from "sonner";

export const Route = createFileRoute("/public/categories")({
  component: CategoriesPage,
});

function CategoriesPage() {
  const { theme, categories, dishes, addCategory, deleteCategory } = useAdmin();
  const isDark = theme === "dark";

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80"
  );

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    addCategory({
      name,
      description: description || `Signature ${name} specialties crafted fresh.`,
      itemCount: "0 Dishes",
      image,
    });
    setName("");
    setDescription("");
    toast.success(`Category "${name}" added`);
  };

  const cardSurface = isDark
    ? "bg-[#18191D] border-white/[0.06]"
    : "bg-white border-black/[0.06] shadow-xs";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-[28px] font-semibold tracking-tight">
          Cuisine Categories
        </h1>
        <p className={`text-xs sm:text-sm mt-1 ${isDark ? "text-zinc-400" : "text-zinc-500"}`}>
          Organize your global menu sections for Saffron &amp; Salt.
        </p>
      </div>

      {/* Add Category Quick Bar */}
      <form
        onSubmit={handleCreate}
        className={`rounded-3xl p-5 border grid grid-cols-1 md:grid-cols-12 gap-3 items-end ${cardSurface}`}
      >
        <div className="md:col-span-3">
          <label className="block text-xs mb-1.5 opacity-75">Cuisine Name</label>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Mediterranean"
            className={`w-full px-3.5 py-2.5 rounded-xl text-xs border outline-none ${
              isDark ? "bg-[#121316] border-white/10" : "bg-zinc-50 border-black/10"
            }`}
          />
        </div>
        <div className="md:col-span-4">
          <label className="block text-xs mb-1.5 opacity-75">Short Description</label>
          <input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="e.g. Mezze platters, grilled halloumi & flatbreads"
            className={`w-full px-3.5 py-2.5 rounded-xl text-xs border outline-none ${
              isDark ? "bg-[#121316] border-white/10" : "bg-zinc-50 border-black/10"
            }`}
          />
        </div>
        <div className="md:col-span-3">
          <label className="block text-xs mb-1.5 opacity-75">Cover Image URL</label>
          <input
            value={image}
            onChange={(e) => setImage(e.target.value)}
            className={`w-full px-3.5 py-2.5 rounded-xl text-xs border outline-none ${
              isDark ? "bg-[#121316] border-white/10" : "bg-zinc-50 border-black/10"
            }`}
          />
        </div>
        <div className="md:col-span-2">
          <button
            type="submit"
            className="w-full py-2.5 px-4 rounded-xl bg-[#5B84FF] text-white text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer hover:bg-[#4B74F0]"
          >
            <Plus className="w-4 h-4" />
            Add Cuisine
          </button>
        </div>
      </form>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {categories.map((cat) => {
          const liveCount = dishes.filter((d) => d.category === cat.name).length;

          return (
            <div
              key={cat.id}
              className={`rounded-3xl border overflow-hidden flex flex-col justify-between ${cardSurface}`}
            >
              <div>
                <div className="h-40 w-full relative overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full text-xs font-semibold bg-black/70 text-white backdrop-blur-md">
                    {liveCount} Dishes
                  </span>
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-semibold">{cat.name}</h3>
                    <button
                      onClick={() => {
                        deleteCategory(cat.id);
                        toast.info(`Removed ${cat.name}`);
                      }}
                      className="p-1.5 rounded-lg text-zinc-400 hover:text-rose-400 cursor-pointer"
                      title="Delete Category"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p
                    className={`text-xs mt-1.5 ${
                      isDark ? "text-zinc-400" : "text-zinc-500"
                    }`}
                  >
                    {cat.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
