"use client";

import { useState } from "react";

export default function Home() {
  const [form, setForm] = useState({
    dishList: "",
    allergies: "",
    severityLevels: "",
    crossContaminationTolerance: "",
    diningContext: "",
    ingredientBrands: "",
  });
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    const res = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    setOutput(data.result || "Error generating allergen report.");
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white px-4 py-12">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/30">
            <span className="text-orange-400 text-sm font-medium">⚠️ AI × Food & Cooking</span>
          </div>
          <h1 className="text-4xl font-bold text-orange-400 mb-3">AI Allergy Checker</h1>
          <p className="text-gray-400 text-lg">Analyze any dish for allergen risks with AI-powered safety analysis</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-2 md:col-span-2">
              <label className="block text-sm font-medium text-gray-300">Recipe or Dish List to Analyze</label>
              <textarea name="dishList" value={form.dishList} onChange={handleChange} required rows={3} placeholder="List dishes or paste recipe ingredients (one per line or comma-separated)" className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 transition-all text-sm" />
            </div>

            <div className="space-y-2 md:col-span-2">
              <label className="block text-sm font-medium text-gray-300">Known Allergies and Severity Levels</label>
              <textarea name="allergies" value={form.allergies} onChange={handleChange} required rows={2} placeholder="e.g. Peanuts (anaphylaxis), Dairy (intolerance), Gluten (celiac), Shellfish, Tree Nuts, Soy, Eggs" className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 transition-all text-sm" />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-300">Cross-Contamination Tolerance</label>
              <select name="crossContaminationTolerance" value={form.crossContaminationTolerance} onChange={handleChange} required className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 transition-all">
                <option value="">Select tolerance</option>
                <option value="Zero Tolerance">Zero Tolerance — Strict avoidance required</option>
                <option value="Low Tolerance">Low Tolerance — Minimal risk acceptable</option>
                <option value="Moderate Tolerance">Moderate Tolerance — Some risk acceptable</option>
                <option value="Not Specified">Not Specified</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-300">Dining Context</label>
              <select name="diningContext" value={form.diningContext} onChange={handleChange} required className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 transition-all">
                <option value="">Select context</option>
                <option value="Home Cooking">Home Cooking</option>
                <option value="Restaurant Dining">Restaurant Dining</option>
                <option value="Catered Event">Catered Event</option>
                <option value="Potluck">Potluck</option>
                <option value="School/Work Cafeteria">School/Work Cafeteria</option>
                <option value="Travel/Airline">Travel/Airline</option>
              </select>
            </div>

            <div className="space-y-2 md:col-span-2">
              <label className="block text-sm font-medium text-gray-300">Ingredient Brands Available (Optional)</label>
              <input name="ingredientBrands" value={form.ingredientBrands} onChange={handleChange} placeholder="e.g. Trader Joe's, Whole Foods, specific brands you trust" className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 transition-all" />
            </div>
          </div>

          <button type="submit" disabled={loading} className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-orange-500/50 text-white font-semibold py-4 rounded-xl transition-all duration-200 text-lg shadow-lg shadow-orange-500/20">
            {loading ? "Analyzing Allergens..." : "Check Allergen Safety"}
          </button>
        </form>

        {output && (
          <div className="bg-gray-800/40 border border-gray-700 rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-orange-400 mb-4">Allergen Risk Report</h2>
            <div className="prose prose-invert prose-orange max-w-none text-gray-200 whitespace-pre-wrap text-sm leading-relaxed">{output}</div>
          </div>
        )}
      </div>
    </main>
  );
}
