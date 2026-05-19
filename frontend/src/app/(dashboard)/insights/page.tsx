"use client";

import { Sparkles, TrendingDown, AlertTriangle, Lightbulb, ArrowRight, Zap } from "lucide-react";

export default function InsightsPage() {
  const handleAction = (actionName: string) => {
    alert(`AI Action Initialized: ${actionName}. We are processing your request to optimize your finances.`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            AI Insights 
            <Sparkles className="w-5 h-5 text-primary" />
          </h2>
          <p className="text-gray-400 text-sm mt-1">Personalized recommendations based on your spending patterns.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Insight Hero */}
        <div className="lg:col-span-2 bg-gradient-to-br from-panel to-panel/50 border border-primary/20 rounded-2xl p-8 relative overflow-hidden glass">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
          
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
              <Zap className="w-4 h-4" />
              Pattern Detected
            </div>
            
            <h3 className="text-3xl font-bold text-white mb-4 leading-tight">
              You're overspending on <span className="text-danger">Food & Dining</span> by 18% compared to similar users.
            </h3>
            
            <p className="text-gray-400 max-w-xl mb-8">
              Based on your transactions over the last 30 days, we've identified a spike in weekend restaurant visits. Reducing this by just 10% could save you ₹4,500 monthly.
            </p>
            
            <button 
              onClick={() => handleAction("Set Optimization Goal")}
              className="bg-primary text-black hover:bg-primary/90 font-semibold px-6 py-3 rounded-xl flex items-center gap-2 transition-colors"
            >
              Set Optimization Goal
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Future Prediction */}
        <div className="bg-panel border border-secondary/20 rounded-2xl p-6 relative overflow-hidden glass flex flex-col justify-between">
          <div className="absolute bottom-0 right-0 w-32 h-32 bg-secondary/10 rounded-full blur-2xl"></div>
          
          <div>
            <div className="flex items-center gap-2 text-secondary mb-4">
              <TrendingDown className="w-5 h-5" />
              <h4 className="font-semibold">Future Prediction</h4>
            </div>
            
            <p className="text-3xl font-bold text-white mb-2">₹14,500</p>
            <p className="text-gray-400 text-sm">Estimated end-of-month balance based on current burn rate.</p>
          </div>
          
          <div className="mt-6 bg-secondary/10 border border-secondary/20 rounded-xl p-4">
            <p className="text-secondary text-sm font-medium">
              Action Required: You have two upcoming bills totaling ₹8,000. Ensure sufficient balance before the 25th.
            </p>
          </div>
        </div>
      </div>

      <h3 className="text-lg font-semibold text-white mt-8 mb-4">Actionable Recommendations</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Card 1 */}
        <div className="bg-panel border border-white/5 rounded-xl p-5 hover:border-primary/30 transition-colors glass">
          <div className="w-10 h-10 rounded-lg bg-warning/10 flex items-center justify-center mb-4">
            <AlertTriangle className="w-5 h-5 text-warning" />
          </div>
          <h4 className="text-white font-medium mb-2">Reduce Weekend Spending</h4>
          <p className="text-gray-400 text-sm mb-4">Your weekend spending is 40% higher than weekdays. Try setting a strict weekend limit.</p>
          <button onClick={() => handleAction("Apply Limit")} className="text-primary text-sm font-medium hover:underline">Apply Limit →</button>
        </div>

        {/* Card 2 */}
        <div className="bg-panel border border-white/5 rounded-xl p-5 hover:border-primary/30 transition-colors glass">
          <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center mb-4">
            <Lightbulb className="w-5 h-5 text-success" />
          </div>
          <h4 className="text-white font-medium mb-2">Optimize Subscriptions</h4>
          <p className="text-gray-400 text-sm mb-4">We found 3 active streaming services. You haven't used Netflix in 3 weeks.</p>
          <button onClick={() => handleAction("Review Subscriptions")} className="text-primary text-sm font-medium hover:underline">Review Subs →</button>
        </div>

        {/* Card 3 */}
        <div className="bg-panel border border-white/5 rounded-xl p-5 hover:border-primary/30 transition-colors glass">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
            <Sparkles className="w-5 h-5 text-primary" />
          </div>
          <h4 className="text-white font-medium mb-2">Smart Budget Suggestion</h4>
          <p className="text-gray-400 text-sm mb-4">Based on next month's predicted bills, we suggest increasing your utility budget by ₹500.</p>
          <button onClick={() => handleAction("Update Budget")} className="text-primary text-sm font-medium hover:underline">Update Budget →</button>
        </div>
      </div>
    </div>
  );
}
