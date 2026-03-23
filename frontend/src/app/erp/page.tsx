"use client";

import Image from 'next/image';
import React, { useState } from 'react';
import {
  BarChart3,
  Users,
  Package,
  ShoppingCart,
  TrendingUp,
  Activity,
  DollarSign,
  Calendar,
  ChevronDown,
  Bell,
  Search,
  Menu,
  Settings,
  LogOut,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import type { LucideIcon } from 'lucide-react';

// UI Components
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

// --- Demo Data (Textile Manufacturing) ---
const revenueData = [
  { name: 'Jan', revenue: 140000, profit: 42000 },
  { name: 'Feb', revenue: 130000, profit: 39000 },
  { name: 'Mar', revenue: 155000, profit: 48000 },
  { name: 'Apr', revenue: 178000, profit: 53000 },
  { name: 'May', revenue: 165000, profit: 49000 },
  { name: 'Jun', revenue: 185000, profit: 56000 },
  { name: 'Jul', revenue: 195000, profit: 59000 },
  { name: 'Aug', revenue: 210000, profit: 64000 },
  { name: 'Sep', revenue: 230000, profit: 71000 },
  { name: 'Oct', revenue: 245000, profit: 76000 },
  { name: 'Nov', revenue: 280000, profit: 89000 },
  { name: 'Dec', revenue: 310000, profit: 98000 },
];

const salesData = [
  { name: 'Mon', sales: 42000 },
  { name: 'Tue', sales: 38000 },
  { name: 'Wed', sales: 51000 },
  { name: 'Thu', sales: 47500 },
  { name: 'Fri', sales: 62000 },
  { name: 'Sat', sales: 23000 },
  { name: 'Sun', sales: 15000 },
];

const recentOrders = [
  { id: 'PO-9281', customer: 'Global Fashion Brands', amount: '$45,200.00', status: 'Delivered', date: '2023-10-24' },
  { id: 'PO-9280', customer: 'Boutique Apparel Ltd.', amount: '$12,450.00', status: 'Processing', date: '2023-10-24' },
  { id: 'PO-9279', customer: 'Metro Clothing Co.', amount: '$85,000.00', status: 'Shipped', date: '2023-10-23' },
  { id: 'PO-9278', customer: 'EcoWear Textiles', amount: '$3,150.00', status: 'Cancelled', date: '2023-10-22' },
  { id: 'PO-9277', customer: 'Urban Styles Inc.', amount: '$28,900.00', status: 'Delivered', date: '2023-10-22' },
];

const lowStockItems = [
  { id: 'MAT-301', name: 'Raw Organic Cotton (Bales)', stock: 120, threshold: 500 },
  { id: 'DYE-884', name: 'Indigo Blue Dye (Vats)', stock: 15, threshold: 50 },
  { id: 'YRN-492', name: 'Polyester Blend Yarn (Cones)', stock: 45, threshold: 200 },
  { id: 'SPC-993', name: 'Industrial Loom Needles', stock: 8, threshold: 25 },
];

// --- Subcomponents ---

type SidebarItemProps = {
  icon: LucideIcon;
  label: string;
  active?: boolean;
  onClick?: () => void;
};

const SidebarItem = ({ icon: Icon, label, active = false, onClick }: SidebarItemProps) => (
  <div onClick={onClick} className={`flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition-colors ${active ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-100'}`}>
    <Icon size={20} className={active ? 'text-blue-600' : 'text-gray-500'} />
    <span className={`font-medium ${active ? 'text-blue-600' : 'text-gray-700 whitespace-nowrap'}`}>{label}</span>
  </div>
);

type StatCardProps = {
  title: string;
  value: string;
  change: string;
  changeType: 'positive' | 'negative' | 'neutral';
  icon: LucideIcon;
};

const StatCard = ({ title, value, change, changeType, icon: Icon }: StatCardProps) => (
  <Card>
    <CardContent className="p-6">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
          <h3 className="text-2xl font-bold text-gray-900">{value}</h3>
        </div>
        <div className="p-3 bg-blue-50 rounded-lg">
          <Icon className="text-blue-600" size={24} />
        </div>
      </div>
      <div className="mt-4 flex items-center text-sm">
        {changeType === 'positive' && <ArrowUpRight className="text-green-500 mr-1" size={16} />}
        {changeType === 'negative' && <ArrowDownRight className="text-red-500 mr-1" size={16} />}
        {changeType === 'neutral' && <span className="text-gray-500 mr-1">-</span>}
        <span className={changeType === 'positive' ? 'text-green-500 font-medium' : changeType === 'negative' ? 'text-red-500 font-medium' : 'text-gray-500 font-medium'}>
          {change}
        </span>
        <span className="text-gray-500 ml-1">vs last month</span>
      </div>
    </CardContent>
  </Card>
);

// --- Main Page ---

export default function ERPDashboard() {
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('Dashboard');

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row font-sans">

      {/* Sidebar */}
      <aside className={`bg-white border-gray-200 flex-shrink-0 transition-all duration-300 z-20 h-screen sticky top-0 flex flex-col absolute md:relative ${isSidebarOpen ? 'w-64 border-r translate-x-0' : 'w-0 -translate-x-full overflow-hidden border-r-0'}`}>
        <div className="h-16 flex items-center px-6 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Activity className="text-white" size={20} />
            </div>
            <span className="text-xl font-bold text-gray-900 tracking-tight">NexERP</span>
          </div>
        </div>

        <div className="p-4 flex-1 overflow-y-auto">
          <div className="space-y-1">
            <p className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 mt-4">Overview</p>
            <SidebarItem icon={BarChart3} label="Dashboard" active={activeTab === 'Dashboard'} onClick={() => setActiveTab('Dashboard')} />
            <SidebarItem icon={ShoppingCart} label="Sales" active={activeTab === 'Sales'} onClick={() => setActiveTab('Sales')} />
            <SidebarItem icon={Package} label="Inventory" active={activeTab === 'Inventory'} onClick={() => setActiveTab('Inventory')} />
            <SidebarItem icon={Users} label="Customers" active={activeTab === 'Customers'} onClick={() => setActiveTab('Customers')} />
          </div>

          <div className="space-y-1 mt-8">
            <p className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Management</p>
            <SidebarItem icon={DollarSign} label="Finance" active={activeTab === 'Finance'} onClick={() => setActiveTab('Finance')} />
            <SidebarItem icon={Calendar} label="Calendar" active={activeTab === 'Calendar'} onClick={() => setActiveTab('Calendar')} />
            <SidebarItem icon={TrendingUp} label="Reports" active={activeTab === 'Reports'} onClick={() => setActiveTab('Reports')} />
          </div>
        </div>

        <div className="p-4 border-t border-gray-100">
          <SidebarItem icon={Settings} label="Settings" active={activeTab === 'Settings'} onClick={() => setActiveTab('Settings')} />
          <SidebarItem icon={LogOut} label="Log Out" />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 sm:px-6 sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!isSidebarOpen)}
              className="p-2 rounded-lg text-gray-500 hover:bg-gray-100"
            >
              <Menu size={20} />
            </button>
            <div className="relative hidden sm:block">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search anything..."
                className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all w-64"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="relative p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors">
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
            </button>

            <div className="flex items-center gap-3 pl-4 border-l border-gray-200 cursor-pointer">
              <Image
                src="https://i.pravatar.cc/150?u=a042581f4e29026704d"
                alt="User avatar"
                width={36}
                height={36}
                className="w-9 h-9 rounded-full border border-gray-200"
              />
              <div className="hidden sm:block">
                <p className="text-sm font-medium text-gray-700">Sarah Jenkins</p>
                <p className="text-xs text-gray-500">Admin</p>
              </div>
              <ChevronDown size={16} className="text-gray-400 hidden sm:block" />
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{activeTab === "Dashboard" ? "Enterprise Dashboard" : activeTab}</h1>
              <p className="text-gray-500 text-sm mt-1">{activeTab === "Dashboard" ? "Here's what's happening with your business today." : `Manage your ${activeTab.toLowerCase()} operations and data here.`}</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="bg-white">
                <Calendar className="mr-2 h-4 w-4" />
                Last 30 Days
              </Button>
              <Button>Generate Report</Button>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard title="Total Revenue" value="$124,563.00" change="+14.5%" changeType="positive" icon={DollarSign} />
            <StatCard title="Active Orders" value="1,429" change="+5.2%" changeType="positive" icon={ShoppingCart} />
            <StatCard title="New Customers" value="384" change="-2.4%" changeType="negative" icon={Users} />
            <StatCard title="Inventory Alerts" value="12" change="Requires attention" changeType="neutral" icon={Package} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Main Chart */}
            <Card className="lg:col-span-2 shadow-sm border-gray-200">
              <CardHeader className="border-b border-gray-100 pb-4">
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>Revenue vs Profit</CardTitle>
                    <CardDescription>Performance over the last 12 months</CardDescription>
                  </div>
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-blue-600"></div>
                      <span className="text-gray-600">Revenue</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-blue-300"></div>
                      <span className="text-gray-600">Profit</span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                        </linearGradient>
                        <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#93c5fd" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#93c5fd" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 12 }} dy={10} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 12 }} dx={-10} tickFormatter={(val) => `$${val / 1000}k`} />
                      <Tooltip
                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        itemStyle={{ fontSize: '14px', fontWeight: 500 }}
                      />
                      <Area type="monotone" dataKey="revenue" stroke="#2563eb" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
                      <Area type="monotone" dataKey="profit" stroke="#93c5fd" strokeWidth={3} fillOpacity={1} fill="url(#colorProfit)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Secondary Chart */}
            <Card className="shadow-sm border-gray-200">
              <CardHeader className="border-b border-gray-100 pb-4">
                <CardTitle>Weekly Sales</CardTitle>
                <CardDescription>Current week performance</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={salesData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 12 }} dy={10} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 12 }} dx={-10} tickFormatter={(val) => `$${val / 1000}k`} />
                      <Tooltip
                        cursor={{ fill: '#f3f4f6' }}
                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                      />
                      <Bar dataKey="sales" fill="#3b82f6" radius={[4, 4, 0, 0]} maxBarSize={40} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Recent Orders */}
            <Card className="lg:col-span-2 shadow-sm border-gray-200">
              <CardHeader className="flex flex-row items-center justify-between border-b border-gray-100 pb-4">
                <div>
                  <CardTitle>Recent Orders</CardTitle>
                  <CardDescription>Latest transactions across all channels</CardDescription>
                </div>
                <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-800">View All</Button>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="text-xs text-gray-500 uppercase bg-gray-50 border-b border-gray-100">
                      <tr>
                        <th className="px-6 py-4 font-medium">Order ID</th>
                        <th className="px-6 py-4 font-medium">Customer</th>
                        <th className="px-6 py-4 font-medium">Date</th>
                        <th className="px-6 py-4 font-medium">Amount</th>
                        <th className="px-6 py-4 font-medium">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {recentOrders.map((order) => (
                        <tr key={order.id} className="hover:bg-gray-50/50 transition-colors">
                          <td className="px-6 py-4 font-medium text-gray-900">{order.id}</td>
                          <td className="px-6 py-4 text-gray-600">{order.customer}</td>
                          <td className="px-6 py-4 text-gray-500">{order.date}</td>
                          <td className="px-6 py-4 font-medium text-gray-900">{order.amount}</td>
                          <td className="px-6 py-4">
                            <Badge
                              variant={
                                order.status === 'Delivered' ? 'success' :
                                order.status === 'Processing' ? 'warning' :
                                order.status === 'Shipped' ? 'default' : 'destructive'
                              }
                            >
                              {order.status}
                            </Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* Inventory Alerts */}
            <Card className="shadow-sm border-gray-200">
              <CardHeader className="flex flex-row items-center justify-between border-b border-gray-100 pb-4">
                <div>
                  <CardTitle>Inventory Alerts</CardTitle>
                  <CardDescription>Items below stock threshold</CardDescription>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="space-y-6">
                  {lowStockItems.map((item) => (
                    <div key={item.id} className="flex items-center justify-between">
                      <div className="flex items-start gap-3">
                        <div className={`p-2 rounded-lg ${item.stock === 0 ? 'bg-red-100 text-red-600' : 'bg-orange-100 text-orange-600'}`}>
                          <Package size={16} />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 text-sm">{item.name}</p>
                          <p className="text-xs text-gray-500">{item.id}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`font-bold text-sm ${item.stock === 0 ? 'text-red-600' : 'text-gray-900'}`}>
                          {item.stock} left
                        </p>
                        <p className="text-xs text-gray-500">Min: {item.threshold}</p>
                      </div>
                    </div>
                  ))}
                  <Button className="w-full mt-4" variant="outline">Restock Items</Button>
                </div>
              </CardContent>
            </Card>
          </div>

        </div>
      </main>
    </div>
  );
}
