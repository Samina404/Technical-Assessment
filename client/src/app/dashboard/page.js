"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell
} from "recharts";
import { 
  TrendingUp, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  Download,
  Filter,
  Calendar,
  Zap
} from "lucide-react";
import Button from "@/components/ui/Button";
import Card, { CardContent, CardHeader, CardTitle } from "@/components/ui/Card";

const chartData = [
  { name: "Mon", tasks: 12, completed: 8 },
  { name: "Tue", tasks: 19, completed: 12 },
  { name: "Wed", tasks: 15, completed: 14 },
  { name: "Thu", tasks: 22, completed: 18 },
  { name: "Fri", tasks: 30, completed: 25 },
  { name: "Sat", tasks: 10, completed: 9 },
  { name: "Sun", tasks: 8, completed: 7 },
];

const pieData = [
  { name: "Completed", value: 65 },
  { name: "In Progress", value: 25 },
  { name: "Overdue", value: 10 },
];

const COLORS = ["#3b82f6", "#10b981", "#ef4444"];

const stats = [
  { label: "Total Goals", value: "24", icon: TargetIcon, color: "text-blue-500", bg: "bg-blue-500/10" },
  { label: "Completed Week", value: "12", icon: CheckCircle2, color: "text-green-500", bg: "bg-green-500/10" },
  { label: "Overdue Tasks", value: "05", icon: AlertCircle, color: "text-red-500", bg: "bg-red-500/10" },
  { label: "Team Velocity", value: "+14%", icon: Zap, color: "text-yellow-500", bg: "bg-yellow-500/10" },
];

function TargetIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  );
}

export default function DashboardPage() {
  const [isExporting, setIsExporting] = useState(false);

  const handleExportCSV = () => {
    setIsExporting(true);
    // Simulate CSV generation
    setTimeout(() => {
      const csvContent = "data:text/csv;charset=utf-8,Category,Value\nTotal Goals,24\nCompleted This Week,12\nOverdue Tasks,5";
      const encodedUri = encodeURI(csvContent);
      const link = document.createElement("a");
      link.setAttribute("href", encodedUri);
      link.setAttribute("download", "teamhub_report.csv");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setIsExporting(false);
    }, 1000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8 pb-20"
    >
      {/* Header Actions */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Executive Summary</h2>
          <p className="text-muted-foreground text-sm">Key performance indicators for your team.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="sm" onClick={handleExportCSV} disabled={isExporting}>
            <Download size={16} className="mr-2" />
            {isExporting ? "Exporting..." : "Export CSV"}
          </Button>
          <Button size="sm">
            <Calendar size={16} className="mr-2" />
            This Month
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="p-6 rounded-2xl glass hover:shadow-2xl transition-all duration-300"
          >
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-xl ${stat.bg}`}>
                <stat.icon className={stat.color} size={24} />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                <h3 className="text-2xl font-bold">{stat.value}</h3>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Goal completion chart */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="lg:col-span-2 p-6 rounded-2xl glass h-[450px]"
        >
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold">Goal Completion Velocity</h3>
            <div className="flex gap-2">
              <div className="flex items-center gap-2 text-[10px] font-bold">
                <div className="w-2 h-2 rounded-full bg-primary" /> TASKS
              </div>
              <div className="flex items-center gap-2 text-[10px] font-bold text-muted-foreground">
                <div className="w-2 h-2 rounded-full bg-muted" /> COMPLETED
              </div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorTasks" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: 'hsl(var(--muted-foreground))', fontSize: 12}} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: 'hsl(var(--muted-foreground))', fontSize: 12}} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(var(--card))', 
                  borderColor: 'hsl(var(--border))',
                  borderRadius: '12px',
                  boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'
                }}
              />
              <Area type="monotone" dataKey="tasks" stroke="var(--primary)" fillOpacity={1} fill="url(#colorTasks)" strokeWidth={3} />
              <Area type="monotone" dataKey="completed" stroke="#10b981" fill="transparent" strokeWidth={2} strokeDasharray="5 5" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Distribution Pie Chart */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="p-6 rounded-2xl glass h-[450px] flex flex-col"
        >
          <h3 className="text-lg font-semibold mb-6">Status Distribution</h3>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 space-y-2">
            {pieData.map((item, index) => (
              <div key={item.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }} />
                  <span className="text-muted-foreground">{item.name}</span>
                </div>
                <span className="font-bold">{item.value}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Keyboard Shortcuts Hint */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 px-4 py-2 bg-zinc-900 text-white rounded-full text-[10px] font-bold tracking-widest uppercase opacity-50 hover:opacity-100 transition-opacity flex gap-4">
        <span>Press <kbd className="bg-zinc-800 px-1.5 py-0.5 rounded border border-zinc-700">?</kbd> for shortcuts</span>
        <span className="text-zinc-600">|</span>
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-green-500" />
          Offline Ready
        </div>
      </div>
    </motion.div>
  );
}
