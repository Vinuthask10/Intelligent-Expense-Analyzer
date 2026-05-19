"use client";

import { useState } from "react";
import { Sparkles, Save, X } from "lucide-react";
import Link from "next/link";

export default function AddExpensePage() {
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [isAiSuggesting, setIsAiSuggesting] = useState(false);
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("Expense");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !description || !category) {
      alert("Please fill in all required fields.");
      return;
    }
    alert(`${type} of ₹${amount} for ${description} has been saved successfully!`);
    setAmount("");
    setDescription("");
    setCategory("");
  };

  const handleDescriptionChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setDescription(val);
    
    // Mock AI category suggestion
    if (val.length > 3) {
      setIsAiSuggesting(true);
      setTimeout(() => {
        const lower = val.toLowerCase();
        if (lower.includes("uber") || lower.includes("flight")) {
          setCategory("Travel");
        } else if (lower.includes("mcdonalds") || lower.includes("food") || lower.includes("lunch")) {
          setCategory("Food");
        } else if (lower.includes("rent")) {
          setCategory("Rent");
        }
        setIsAiSuggesting(false);
      }, 500);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Add Transaction</h2>
          <p className="text-gray-400 text-sm mt-1">Record a new expense or income.</p>
        </div>
        <Link href="/">
          <button className="p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </Link>
      </div>

      <div className="bg-panel rounded-2xl border border-white/5 p-6 glass">
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="bg-white/5 p-1 rounded-xl border border-white/10">
            <div className="bg-danger text-white py-2 rounded-lg text-sm font-medium shadow-sm transition-all text-center">
              New Expense
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Amount (₹)</label>
              <input 
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="w-full bg-background/50 border border-white/10 rounded-xl px-4 py-3 text-2xl text-white placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all font-mono"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Description / Notes</label>
              <input 
                type="text"
                value={description}
                onChange={handleDescriptionChange}
                placeholder="e.g., Uber to airport"
                className="w-full bg-background/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all"
              />
            </div>

            <div className="relative">
              <label className="block text-sm font-medium text-gray-400 mb-2">Category</label>
              <div className="relative flex items-center">
                <select 
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-background/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all appearance-none"
                >
                  <option value="" disabled>Select a category</option>
                  <option value="Food">Food & Dining</option>
                  <option value="Travel">Transportation & Travel</option>
                  <option value="Rent">Rent & Utilities</option>
                  <option value="Entertainment">Entertainment</option>
                  <option value="Shopping">Shopping</option>
                  <option value="Other">Other</option>
                </select>
                
                {isAiSuggesting && (
                  <div className="absolute right-12 flex items-center gap-1 text-primary text-xs font-medium animate-pulse">
                    <Sparkles className="w-3 h-3" />
                    Analyzing...
                  </div>
                )}
                
                {!isAiSuggesting && category && description.length > 3 && (
                  <div className="absolute right-12 flex items-center gap-1 text-primary text-xs font-medium">
                    <Sparkles className="w-3 h-3" />
                    Auto-suggested
                  </div>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Date</label>
                <input 
                  type="date"
                  defaultValue={new Date().toISOString().split('T')[0]}
                  className="w-full bg-background/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all [color-scheme:dark]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Payment Method</label>
                <select className="w-full bg-background/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all appearance-none">
                  <option value="UPI">UPI</option>
                  <option value="Card">Card</option>
                  <option value="Cash">Cash</option>
                </select>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-white/5">
            <button className="w-full bg-primary text-black hover:bg-primary/90 font-semibold py-3 rounded-xl flex items-center justify-center gap-2 transition-colors">
              <Save className="w-5 h-5" />
              Save Transaction
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
