"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from "recharts";

const data = [
  { name: "Food", value: 4500 },
  { name: "Rent", value: 12000 },
  { name: "Travel", value: 3200 },
  { name: "Bills", value: 2100 },
  { name: "Entertainment", value: 1500 },
];

const monthlyData = [
  { name: "Jan", expense: 18000, income: 25000 },
  { name: "Feb", expense: 22000, income: 25000 },
  { name: "Mar", expense: 15000, income: 25000 },
  { name: "Apr", expense: 25000, income: 25000 },
  { name: "May", expense: 19000, income: 30000 },
];

const COLORS = ["#00e5ff", "#b026ff", "#00e676", "#ff1744", "#ffeb3b"];

export default function AnalysisPage() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white">Category Analysis</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-panel p-6 rounded-2xl border border-white/5 glass">
          <h3 className="text-lg font-semibold text-white mb-6">Spending Distribution</h3>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={data} cx="50%" cy="50%" innerRadius={80} outerRadius={110} paddingAngle={5} dataKey="value">
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: "#1a1a1a", borderColor: "#333", color: "#fff" }} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-panel p-6 rounded-2xl border border-white/5 glass">
          <h3 className="text-lg font-semibold text-white mb-6">Income vs Expenses</h3>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData}>
                <XAxis dataKey="name" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip contentStyle={{ backgroundColor: "#1a1a1a", borderColor: "#333", color: "#fff" }} />
                <Legend />
                <Bar dataKey="income" fill="#00e676" radius={[4, 4, 0, 0]} />
                <Bar dataKey="expense" fill="#ff1744" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
