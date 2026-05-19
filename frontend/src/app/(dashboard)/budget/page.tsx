"use client";

import { useState } from "react";
import { Target, Plus } from "lucide-react";

export default function BudgetPage() {
  const [budgetList, setBudgetList] = useState([
    { category: "Food & Dining", limit: 5000, spent: 4200, color: "#00e5ff" },
    { category: "Transportation", limit: 3000, spent: 1200, color: "#b026ff" },
    { category: "Entertainment", limit: 2000, spent: 1800, color: "#ffeb3b" },
    { category: "Rent", limit: 12000, spent: 12000, color: "#00e676" },
  ]);

  const handleAddBudget = () => {
    const category = prompt("Enter category name:");
    const limit = prompt("Enter monthly limit (₹):");
    
    if (category && limit) {
      const newBudget = {
        category,
        limit: parseInt(limit),
        spent: 0,
        color: "#" + Math.floor(Math.random()*16777215).toString(16)
      };
      setBudgetList([...budgetList, newBudget]);
      alert(`Budget for ${category} has been set!`);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">Budget Planning</h2>
        <button 
          onClick={handleAddBudget}
          className="bg-primary text-black font-semibold px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-primary/90 transition-all"
        >
          <Plus className="w-5 h-5" />
          Set New Budget
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {budgetList.map((budget) => {
          const percentage = Math.min((budget.spent / budget.limit) * 100, 100);
          return (
            <div key={budget.category} className="bg-panel p-6 rounded-2xl border border-white/5 glass">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="text-white font-medium">{budget.category}</h4>
                  <p className="text-gray-400 text-sm">Monthly Target: ₹{budget.limit}</p>
                </div>
                <div className={`text-sm font-bold ${percentage >= 90 ? 'text-danger' : 'text-primary'}`}>
                  {percentage.toFixed(0)}% used
                </div>
              </div>

              <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden mb-4">
                <div 
                  className="h-full transition-all duration-500"
                  style={{ width: `${percentage}%`, backgroundColor: budget.color }}
                ></div>
              </div>

              <div className="flex justify-between text-xs font-medium">
                <span className="text-gray-500">Spent: ₹{budget.spent}</span>
                <span className="text-gray-500">Remaining: ₹{budget.limit - budget.spent}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
