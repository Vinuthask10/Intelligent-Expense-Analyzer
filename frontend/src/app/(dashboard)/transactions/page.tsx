"use client";

import { useState, useMemo } from "react";
import { Search, Filter, ArrowDownToLine, Check, FileDown } from "lucide-react";
import { useAppContext } from "@/context/AppContext";

const mockTransactions = [
  { id: 1, type: "Expense", amount: 1500, category: "Food", date: "2026-05-01", notes: "Dinner at McDonald's", method: "Card", ai: true },
  { id: 2, type: "Income", amount: 50000, category: "Salary", date: "2026-05-02", notes: "May Salary", method: "UPI", ai: false },
  { id: 3, type: "Expense", amount: 450, category: "Travel", date: "2026-05-03", notes: "Uber to work", method: "UPI", ai: true },
  { id: 4, type: "Expense", amount: 12000, category: "Rent", date: "2026-05-05", notes: "Monthly Rent", method: "Card", ai: false },
  { id: 5, type: "Expense", amount: 800, category: "Entertainment", date: "2026-05-06", notes: "Movie tickets", method: "UPI", ai: false },
  { id: 6, type: "Expense", amount: 3500, category: "Shopping", date: "2026-05-10", notes: "New headphones", method: "Card", ai: false },
  { id: 7, type: "Expense", amount: 2000, category: "Food", date: "2026-04-15", notes: "Grocery shopping", method: "Card", ai: true },
  { id: 8, type: "Expense", amount: 500, category: "Travel", date: "2026-04-20", notes: "Fuel refill", method: "UPI", ai: false },
  { id: 9, type: "Expense", amount: 1500, category: "Entertainment", date: "2026-06-01", notes: "Concert tickets", method: "Card", ai: true },
  { id: 10, type: "Expense", amount: 2500, category: "Bills", date: "2026-03-10", notes: "Electricity Bill", method: "UPI", ai: false },
  { id: 11, type: "Expense", amount: 1200, category: "Food", date: "2026-03-15", notes: "Office lunch", method: "Card", ai: true },
  { id: 12, type: "Expense", amount: 4500, category: "Shopping", date: "2026-02-05", notes: "Winter jacket", method: "Card", ai: false },
  { id: 13, type: "Expense", amount: 600, category: "Travel", date: "2026-02-14", notes: "Taxi ride", method: "UPI", ai: true },
  { id: 14, type: "Expense", amount: 3000, category: "Bills", date: "2026-01-20", notes: "Internet bill", method: "UPI", ai: false },
  { id: 15, type: "Income", amount: 48000, category: "Salary", date: "2026-01-01", notes: "January Salary", method: "Bank Transfer", ai: false },
];

export default function TransactionsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const { selectedDate } = useAppContext();

  const handleExport = () => {
    const headers = "ID,Type,Amount,Category,Date,Notes,Method\n";
    const csvContent = mockTransactions.map(t => `${t.id},${t.type},${t.amount},${t.category},${t.date},"${t.notes}",${t.method}`).join("\n");
    const blob = new Blob([headers + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "transactions_export.csv");
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    alert("CSV Exported successfully!");
  };

  const filteredTransactions = useMemo(() => {
    let filtered = mockTransactions.filter((t) => {
      const matchesSearch = t.notes.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            t.category.toLowerCase().includes(searchTerm.toLowerCase());
      
      const tDate = new Date(t.date);
      const sDate = new Date(selectedDate);
      const matchesDate = tDate.getMonth() === sDate.getMonth() && tDate.getFullYear() === sDate.getFullYear();
      
      return matchesSearch && matchesDate;
    });

    // If no transactions found for the month, generate dynamic ones so it's never empty
    if (filtered.length === 0 && !searchTerm) {
      const sDate = new Date(selectedDate);
      const year = sDate.getFullYear();
      const month = String(sDate.getMonth() + 1).padStart(2, '0');
      
      filtered = [
        { id: 101, type: "Expense", amount: 2500, category: "Food", date: `${year}-${month}-05`, notes: "Dynamic Grocery Item", method: "UPI", ai: true },
        { id: 102, type: "Expense", amount: 1200, category: "Bills", date: `${year}-${month}-12`, notes: "Utility Payment", method: "Card", ai: false },
        { id: 103, type: "Income", amount: 45000, category: "Salary", date: `${year}-${month}-01`, notes: "Monthly Pay", method: "Bank", ai: false },
        { id: 104, type: "Expense", amount: 800, category: "Travel", date: `${year}-${month}-18`, notes: "Fuel/Transport", method: "UPI", ai: true },
        { id: 105, type: "Expense", amount: 1500, category: "Entertainment", date: `${year}-${month}-25`, notes: "Miscellaneous Spend", method: "Card", ai: false },
      ];
    }

    return filtered;
  }, [selectedDate, searchTerm]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Transactions</h2>
          <p className="text-gray-400 text-sm mt-1">View and search your complete history.</p>
        </div>
        
        <button 
          onClick={handleExport}
          className="flex items-center gap-2 bg-white/5 border border-white/10 hover:bg-white/10 text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors"
        >
          <FileDown className="w-4 h-4" />
          Export CSV
        </button>
      </div>

      <div className="bg-panel rounded-2xl border border-white/5 overflow-hidden glass">
        <div className="p-4 border-b border-white/5 flex flex-col sm:flex-row gap-4 justify-between items-center bg-white/5">
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input 
              type="text" 
              placeholder="Search by notes or category..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-background/50 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all"
            />
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 text-gray-400 text-xs uppercase tracking-wider bg-white/[0.02]">
                <th className="px-6 py-4 font-medium">Date</th>
                <th className="px-6 py-4 font-medium">Description</th>
                <th className="px-6 py-4 font-medium">Category</th>
                <th className="px-6 py-4 font-medium">Method</th>
                <th className="px-6 py-4 font-medium text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="text-sm divide-y divide-white/5">
              {filteredTransactions.map((tx) => (
                <tr key={tx.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="px-6 py-4 text-gray-300 whitespace-nowrap">{tx.date}</td>
                  <td className="px-6 py-4 text-white">
                    <div className="font-medium">{tx.notes}</div>
                    {tx.ai && (
                      <div className="flex items-center mt-1 text-[10px] text-primary">
                        <Check className="w-3 h-3 mr-1" />
                        AI Categorized
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-white/10 text-gray-300">
                      {tx.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-400">{tx.method}</td>
                  <td className={`px-6 py-4 text-right font-medium whitespace-nowrap ${tx.type === 'Income' ? 'text-success' : 'text-white'}`}>
                    {tx.type === 'Income' ? '+' : '-'}₹{tx.amount.toLocaleString()}
                  </td>
                </tr>
              ))}
              
              {filteredTransactions.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                    No transactions found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
