"use client";

import { 
  ArrowUpRight, 
  ArrowDownRight, 
  Wallet, 
  TrendingUp, 
  CreditCard, 
  PiggyBank 
} from "lucide-react";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts";

const expenseData = [
  { name: 'Jan', amount: 4000 },
  { name: 'Feb', amount: 3000 },
  { name: 'Mar', amount: 2000 },
  { name: 'Apr', amount: 2780 },
  { name: 'May', amount: 1890 },
  { name: 'Jun', amount: 2390 },
  { name: 'Jul', amount: 3490 },
  { name: 'Aug', amount: 4000 },
  { name: 'Sep', amount: 3200 },
  { name: 'Oct', amount: 2800 },
  { name: 'Nov', amount: 3900 },
  { name: 'Dec', amount: 4500 },
];

const categoryData = [
  { name: 'Food', value: 400 },
  { name: 'Travel', value: 300 },
  { name: 'Rent', value: 800 },
  { name: 'Entertainment', value: 200 },
];

import { useAppContext } from "@/context/AppContext";

const COLORS = ['#00e5ff', '#b026ff', '#00e676', '#ff1744'];

function KpiCard({ title, amount, trend, isPositive, icon: Icon }: any) {
  return (
    <div className="bg-panel rounded-2xl p-6 border border-white/5 relative overflow-hidden glass">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-gray-400 text-sm font-medium">{title}</p>
          <h3 className="text-3xl font-bold text-white mt-2">₹{amount}</h3>
        </div>
        <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center">
          <Icon className="w-6 h-6 text-primary" />
        </div>
      </div>
      
      <div className="mt-4 flex items-center gap-2">
        <span className={`flex items-center text-sm font-medium ${isPositive ? 'text-success' : 'text-danger'}`}>
          {isPositive ? <ArrowUpRight className="w-4 h-4 mr-1" /> : <ArrowDownRight className="w-4 h-4 mr-1" />}
          {trend}%
        </span>
        <span className="text-gray-500 text-sm">vs last month</span>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { selectedDate } = useAppContext();
  
  // Simple mock: hash the date string to get dynamic-ish values
  const dateSeed = selectedDate.split('-').reduce((acc, part) => acc + parseInt(part), 0);
  const getMockVal = (base: number) => (base + (dateSeed % 5000)).toLocaleString();

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Financial Overview</h2>
          <p className="text-gray-400 text-sm mt-1">Summary for {new Date(selectedDate).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard title="Total Balance" amount={getMockVal(120000)} trend="12.5" isPositive={true} icon={Wallet} />
        <KpiCard title="Total Income" amount={getMockVal(80000)} trend="8.2" isPositive={true} icon={TrendingUp} />
        <KpiCard title="Total Expenses" amount={getMockVal(30000)} trend="4.1" isPositive={false} icon={CreditCard} />
        <KpiCard title="Savings" amount={getMockVal(50000)} trend="15.3" isPositive={true} icon={PiggyBank} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-panel rounded-2xl p-6 border border-white/5 glass">
          <h3 className="text-lg font-semibold text-white mb-6">Expense Trend</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={expenseData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00e5ff" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#00e5ff" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                <XAxis dataKey="name" stroke="#6b7280" tick={{fill: '#6b7280'}} axisLine={false} tickLine={false} />
                <YAxis stroke="#6b7280" tick={{fill: '#6b7280'}} axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1a1a1a', borderColor: '#333', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="amount" stroke="#00e5ff" strokeWidth={3} fillOpacity={1} fill="url(#colorAmount)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-panel rounded-2xl p-6 border border-white/5 glass">
          <h3 className="text-lg font-semibold text-white mb-6">Categories</h3>
          <div className="h-[300px] w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1a1a1a', borderColor: '#333', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Legend verticalAlign="bottom" height={36} iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
